import { Component, computed, inject, Input } from '@angular/core';
import { Dub } from '../../../../types/dub.type';
import { DubDisplayerService } from '../../../dub-displayer/services/dub-displayer/dub-displayer.service';

@Component({
  selector: 'app-dub-segment',
  imports: [],
  templateUrl: './dub-segment.html',
  styleUrl: './dub-segment.scss',
})
export class DubSegment {
  @Input({ required: true }) dubSegment!: Dub;
  @Input({ required: true }) nbPersonsToDub!: number;
  @Input({ required: true }) sectionDurationInSeconds!: number;
  @Input({ required: true }) containerWidthInPixels!: number;
  @Input({ required: true }) currHorizontalPositionOfMovingIndicator!: string;
  @Input({ required: true }) zeroPositionInPixels!: number;
  @Input({ required: true }) videoTimeCode!: number;

  private readonly dubDisplayerService = inject(DubDisplayerService);

  protected dubSegmentHeight = computed(() => {
    const personsCount = this.nbPersonsToDub;
    const baseHeight = 10;

    return `${baseHeight * personsCount}rem`;
  })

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
    const duration = dubEndTime - dubStartTime;
    const width = (duration / sectionDurationInSeconds) * containerWidthInPixels;
    return `${width}px`;
  }
}
