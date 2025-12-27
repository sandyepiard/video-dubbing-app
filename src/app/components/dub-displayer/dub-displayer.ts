import { Component, computed, ElementRef, inject, ViewChild } from '@angular/core';
import { DubSegment } from '../dub-segment/dub-segment';
import { VideoService } from '../../services/video/video.service';
import { DubService } from '../../services/dub/dub.service';
import { DubDisplayerService } from '../../services/dub-displayer/dub-displayer.service';
import { PersonWithDubs } from '../../types/dub.type';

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

   get containerHeightInPixels(): number {
    return this.dubDisplayer.nativeElement.clientHeight;
  }

  get readLinePositionInPixels(): number {
    return this.readLine.nativeElement.offsetLeft || 0;
  }

  protected readonly currHorizontalPositionOfMovingIndicator = computed(() => {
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

  protected readonly currDubsToShowByPersons = computed(() => {
    const personsToDub = this.personsToDub();
    const dubsToShow = this.currDubsToShow();

    return personsToDub.map(person => {
      const dubs = dubsToShow.filter(dub => dub.dubbingPersonName === person.name);
      const personWithDubs: PersonWithDubs = { person, dubs };

      return personWithDubs;
    });
  })
}
