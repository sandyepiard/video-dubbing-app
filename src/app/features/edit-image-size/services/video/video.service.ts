import { Injectable, model, Signal, signal } from '@angular/core';
import { defaultVideoSize } from '../../../../constants/video.const';
import { VideoSize } from '../../../../types/video.type';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private readonly videoSize = signal<VideoSize>({
    width: defaultVideoSize.width,
    height: defaultVideoSize.height,
  });

  private readonly isVideoPlaying = signal<boolean>(false);
  private readonly videoTimeCode = signal<number>(0);
  private readonly videoDuration = signal<number>(0);

  getVideoSize(): VideoSize {
    return this.videoSize();
  }

  updateVideoSize(width: number, height: number): void {
    this.videoSize.set({ width, height });
  }

  setVideoPlaying(isPlaying: boolean): void {
    this.isVideoPlaying.set(isPlaying);
  }

  getIsVideoPlaying(): Signal<boolean> {
    return this.isVideoPlaying.asReadonly();
  }

  setVideoTimeCode(timeCode: number): void {
    this.videoTimeCode.set(timeCode);
  }

  getVideoTimeCode(): Signal<number> {
    return this.videoTimeCode.asReadonly();
  }

  setVideoDuration(duration: number): void {
    this.videoDuration.set(duration);
  }

  getVideoDuration(): Signal<number> {
    return this.videoDuration.asReadonly();
  }
}
