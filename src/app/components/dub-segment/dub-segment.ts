import { Component, computed, inject, Input } from '@angular/core';
import { DubDisplayerService } from '../../services/dub-displayer/dub-displayer.service';
import { Dub, DubPerson } from '../../types/dub.type';

@Component({
  selector: 'app-dub-segment',
  imports: [],
  templateUrl: './dub-segment.html',
  styleUrl: './dub-segment.scss',
})
export class DubSegment {
  @Input({ required: true }) personIndex!: number;
  @Input({ required: true }) dubbingPerson!: DubPerson;
  @Input({ required: true }) dubSegment!: Dub;
  @Input({ required: true }) nbPersonsToDub!: number;
  @Input({ required: true }) containerHeightInPixels!: number;
  @Input({ required: true }) containerWidthInPixels!: number;
  @Input({ required: true }) currHorizontalPositionOfMovingIndicator!: string;
  @Input({ required: true }) zeroPositionInPixels!: number;
  @Input({ required: true }) videoTimeCode!: number;

  private readonly dubDisplayerService = inject(DubDisplayerService);

  protected readonly sectionDurationInSeconds = this.dubDisplayerService.sectionDurationInSeconds;

  protected dubSegmentHeight = computed(() => {
    const personsCount = this.nbPersonsToDub;
    return `${this.containerHeightInPixels / personsCount}px`;
  })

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
      containerWidthInPixels,
      zeroPositionInPixels
    );

    const currHorizontalPositionOfMovingIndicatorAsNumber = parseFloat(currHorizontalPositionOfMovingIndicator.replace('px', ''));
    const leftPositionBasedOnZeroPosOffsetAndMovingIndicator = (zeroPositionInPixels * 2) + leftPosition - currHorizontalPositionOfMovingIndicatorAsNumber;

    return `${leftPositionBasedOnZeroPosOffsetAndMovingIndicator}px`;
  }

  protected calculateWidth(dubStartTime: number, dubEndTime: number): string {
    const { sectionDurationInSeconds, containerWidthInPixels } = this;

    const sectionDurationInSecondsValue = sectionDurationInSeconds(); 

    const duration = dubEndTime - dubStartTime;
    const width = (duration / sectionDurationInSecondsValue) * containerWidthInPixels;
    
    return `${width}px`;
  }
}
