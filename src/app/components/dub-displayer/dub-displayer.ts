import { Component, computed, ElementRef, inject, ViewChild } from '@angular/core';
import { VideoService } from '../../features/edit-image-size/services/video/video.service';

@Component({
  selector: 'app-dub-displayer',
  imports: [],
  templateUrl: './dub-displayer.html',
  styleUrl: './dub-displayer.scss',
})
export class DubDisplayer {
  private readonly videoService = inject(VideoService);

  protected readonly isVideoPlaying = this.videoService.getIsVideoPlaying();
  protected readonly videoTimeCode = this.videoService.getVideoTimeCode();
  protected readonly videoDuration = this.videoService.getVideoDuration();

  @ViewChild('dubDisplayer', { static: true }) dubDisplayer!: ElementRef<HTMLDivElement>;

  protected currHorizontalPositionOfMovingIndicator = computed(() => {
    const timeCode = this.videoTimeCode();

    const sectionDurationInSeconds = 10;
    const containerWidthInPixels = this.dubDisplayer.nativeElement.clientWidth;

    const position =
      ((timeCode % sectionDurationInSeconds) / sectionDurationInSeconds) * containerWidthInPixels;
    const positionInSection = position % containerWidthInPixels;

    return `${positionInSection}px`;
  });
}
