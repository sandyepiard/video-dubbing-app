import { Component, computed, ElementRef, inject, ViewChild } from '@angular/core';
import { VideoService } from '../../features/edit-image-size/services/video/video.service';
import { DubService } from '../../features/dub/services/dub/dub.service';
import { DubSegment } from '../../features/dub-segment/components/dub-segment/dub-segment';
import { DubDisplayerService } from '../../features/dub-displayer/services/dub-displayer/dub-displayer.service';

@Component({
  selector: 'app-dub-displayer',
  imports: [DubSegment],
  templateUrl: './dub-displayer.html',
  styleUrl: './dub-displayer.scss',
})
export class DubDisplayer {
  private readonly videoService = inject(VideoService);
  private readonly dubService = inject(DubService);
  private readonly dubDisplayerService = inject(DubDisplayerService);

  protected readonly isVideoPlaying = this.videoService.getIsVideoPlaying();
  protected readonly videoTimeCode = this.videoService.getVideoTimeCode();
  protected readonly videoDuration = this.videoService.getVideoDuration();
  protected readonly sectionDurationInSeconds = this.dubDisplayerService.sectionDurationInSeconds;

  private readonly dubs = this.dubService.getDubs();
  protected readonly personsToDub = this.dubService.getPersonsToDub();

  @ViewChild('readLine', { static: true }) readLine!: ElementRef<HTMLDivElement>;
  @ViewChild('dubDisplayer', { static: true }) dubDisplayer!: ElementRef<HTMLDivElement>;

  get containerWidthInPixels(): number {
    return this.dubDisplayer.nativeElement.clientWidth;
  }

  get readLinePositionInPixels(): number {
    return this.readLine.nativeElement.offsetLeft || 0;
  }

  protected currHorizontalPositionOfMovingIndicator = computed(() => {
    const { sectionDurationInSeconds, containerWidthInPixels } = this;

    const timeCode = this.videoTimeCode();
    const sectionDurationInSecondsValue = sectionDurationInSeconds();

    const position =
      ((timeCode % sectionDurationInSecondsValue) / sectionDurationInSecondsValue) * containerWidthInPixels;
    const positionInSection = position % containerWidthInPixels;

    return `${positionInSection}px`;
  });

  protected readonly currDubsToShow = computed(() => {
    const { sectionDurationInSeconds, videoTimeCode } = this

    const timeCode = videoTimeCode();
    const sectionDurationInSecondsValue = sectionDurationInSeconds();

    const sectionsPassed = Math.floor(timeCode / sectionDurationInSecondsValue);
    const sectionStartTime = sectionsPassed * sectionDurationInSecondsValue;
    const sectionEndTime = sectionStartTime + sectionDurationInSecondsValue;
    return this.dubs().filter((dub) => {
      const dubStartsInSection =
        dub.startTime >= sectionStartTime && dub.startTime < sectionEndTime;
      const dubEndsInSection =
        dub.endTime > sectionStartTime && dub.endTime <= sectionEndTime;
      const dubSpansSection =
        dub.startTime < sectionStartTime && dub.endTime > sectionEndTime;

      return dubStartsInSection || dubEndsInSection || dubSpansSection;
    });
  });
}
