import { Component, computed, effect, EffectRef, inject, input, Input, signal } from '@angular/core';
import { DubDisplayerService } from '../../services/dub-displayer/dub-displayer.service';
import { Dub, DubPerson } from '../../types/dub.type';
import { MouseDirection } from '../../types/mouse.type';
import { DubService } from '../../services/dub/dub.service';

@Component({
  selector: 'app-dub-segment',
  imports: [],
  templateUrl: './dub-segment.html',
  styleUrl: './dub-segment.scss',
})
export class DubSegment {
  @Input({ required: true }) personIndex!: number;
  @Input({ required: true }) dubbingPerson!: DubPerson;
  dubSegment = input<Dub>();
  @Input({ required: true }) nbPersonsToDub!: number;
  @Input({ required: true }) containerHeightInPixels!: number;
  containerWidthInPixels = input<number>(0);
  @Input({ required: true }) currHorizontalPositionOfMovingIndicator!: string;
  @Input({ required: true }) zeroPositionInPixels!: number;
  @Input({ required: true }) videoTimeCode!: number;

  private readonly dubDisplayerService = inject(DubDisplayerService);
  private readonly dubService = inject(DubService);

  protected readonly sectionDurationInSeconds = this.dubDisplayerService.sectionDurationInSeconds;

  currSegmentSide: 'left' | 'right' | null = null;

  private readonly isHolding = signal(false);
  protected readonly isLongPress = signal(false);
  protected isSegmentBeingModified = signal(false);
  protected readonly currDubSegment = signal<Dub | null>(null);

  protected readonly startX = signal<number | null>(null);
  protected readonly currentX = signal<number | null>(null);

  private mouseLongPressTimeoutId?: number;

  protected dubSegmentHeight = computed(() => {
    const personsCount = this.nbPersonsToDub;
    return `${this.containerHeightInPixels / personsCount}px`;
  })

  protected segmentWidth = computed(() => {
    const { sectionDurationInSeconds, containerWidthInPixels, currDubSegment } = this;
    const dubSegmentValue = currDubSegment();
    if (!dubSegmentValue) {
      return '0px';
    }

    const { startTime, endTime } = dubSegmentValue;

    const sectionDurationInSecondsValue = sectionDurationInSeconds(); 

    const duration = endTime - startTime;
    const width = (duration / sectionDurationInSecondsValue) * containerWidthInPixels();
    
    return `${width}px`;
  })

  protected mouseDirectionWhenModifyingSegment = computed<MouseDirection>(() => {
    const { isSegmentBeingModified, startX, currentX } = this;

    const isSegmentBeingModifiedValue = isSegmentBeingModified();
    const currentXValue = currentX();
    const startXValue = startX();

    if (!isSegmentBeingModifiedValue || startXValue === null || currentXValue === null) {
      return null;
    }

    const delta = currentXValue - startXValue;
    if (Math.abs(delta) < 5) return null; // zone morte

    const mouseDirection: MouseDirection = delta > 0 ? 'right' : 'left';

    return mouseDirection;
  });

  protected readonly setCurrDubSegmentEffect = effect(() => {
    const { dubSegment, currDubSegment } = this;
    const dubSegmentValue = dubSegment();

    currDubSegment.set(dubSegmentValue ?? null);
  })

  protected readonly setIsSegmentBeingModifiedEffect = effect(() => {
    const isHolding = this.isHolding();
    const hasSide = this.currSegmentSide !== null;

    if (!isHolding && this.isSegmentBeingModified()) {
      this.isSegmentBeingModified.set(false);

      const currDubSegment = this.currDubSegment();
      if (currDubSegment) {
        this.dubService.updateDubSegment(currDubSegment);
      }
    
      return;
    }

    if (isHolding && hasSide) {
      this.isSegmentBeingModified.set(true);
    }
  });

  protected readonly changeSegmentDurationEffect = effect(() => {
    const { mouseDirectionWhenModifyingSegment, dubSegment, currSegmentSide } = this

    const mouseDirectionWhenModifyingSegmentValue = mouseDirectionWhenModifyingSegment();
    const dubSegmentValue = dubSegment();
    if (!mouseDirectionWhenModifyingSegmentValue || !dubSegmentValue) {
      return;
    }

    const modificationAmountInSeconds = 0.1; // Amount to modify per effect run

    let newStartTime = dubSegmentValue.startTime;
    let newEndTime = dubSegmentValue.endTime;

    if (currSegmentSide === 'right') {
      if (mouseDirectionWhenModifyingSegmentValue === 'right') {
        newEndTime += modificationAmountInSeconds;
      } else if (mouseDirectionWhenModifyingSegmentValue === 'left') {
        newEndTime = Math.max(newStartTime + 0.1, newEndTime - modificationAmountInSeconds);
      }
    } else if (currSegmentSide === 'left') {
      if (mouseDirectionWhenModifyingSegmentValue === 'right') {
        newStartTime = Math.min(newEndTime - 0.1, newStartTime + modificationAmountInSeconds);
      } else if (mouseDirectionWhenModifyingSegmentValue === 'left') {
        newStartTime -= modificationAmountInSeconds;
      }
    }

    const newDubSegment: Dub = {
      ...dubSegmentValue,
      startTime: newStartTime,
      endTime: newEndTime,
    }

    this.currDubSegment.set(newDubSegment);
  });

  protected calculateTopPosition(): string {
    const personIndex = this.personIndex
    const heightPerPerson = this.dubSegmentHeight().replace('px', '');
    const topPosition = personIndex * parseFloat(heightPerPerson);

    return `${topPosition}px`;
  }


  protected calculateLeftPosition(dubStartTime: number): string {
    const { containerWidthInPixels, zeroPositionInPixels, currHorizontalPositionOfMovingIndicator } = this;
    
    const leftPosition = this.dubDisplayerService.getLeftPixelsPositionFromTimeCodeInSegment(
      dubStartTime,
      containerWidthInPixels(),
      zeroPositionInPixels
    );

    const currHorizontalPositionOfMovingIndicatorAsNumber = parseFloat(currHorizontalPositionOfMovingIndicator.replace('px', ''));
    const leftPositionBasedOnZeroPosOffsetAndMovingIndicator = (zeroPositionInPixels * 2) + leftPosition - currHorizontalPositionOfMovingIndicatorAsNumber;

    return `${leftPositionBasedOnZeroPosOffsetAndMovingIndicator}px`;
  }

  protected onPointerDown(event: MouseEvent): void {
    event.preventDefault();

    this.isHolding.set(true);
    this.startX.set(event.clientX);
    this.currentX.set(event.clientX);

    this.mouseLongPressTimeoutId = window.setTimeout(() => {
      if (this.isHolding()) {
        this.isLongPress.set(true);
      }
    }, 500);
  }

  protected onPointerUp(): void {
    this.isHolding.set(false);
    this.isLongPress.set(false);
    this.startX.set(null);
    this.currentX.set(null);
    clearTimeout(this.mouseLongPressTimeoutId);
  }

  protected onPointerMove(event: MouseEvent): void {
    const element = event.currentTarget as HTMLElement;
    const rect = element.getBoundingClientRect();

    const { segmentWidth } = this;
    const width = segmentWidth();
    const segmentWidthInPixels = parseFloat(width.replace('px', ''));

    this.currentX.set(event.clientX);

    const tenPercentOfWidth = segmentWidthInPixels * 0.1;
    const leftBoundary = rect.left + tenPercentOfWidth;
    const rightBoundary = rect.right - tenPercentOfWidth;
    const isOnLeftSide = event.clientX < leftBoundary;
    const isOnRightSide = event.clientX > rightBoundary;

    const currSegmentSide = isOnLeftSide ? 'left' : isOnRightSide ? 'right' : null;
    this.currSegmentSide = currSegmentSide;
  }

  protected onPointerLeave(): void {
    this.currSegmentSide = null;
    this.onPointerUp()
  }
}
