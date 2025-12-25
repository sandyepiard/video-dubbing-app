import { Injectable, model, signal } from '@angular/core';
import { defaultVideoSize } from '../../../../constants/video.const';
import { VideoSize } from '../../../../types/video.type';

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private readonly videoSize = signal<VideoSize>({ width: defaultVideoSize.width, height: defaultVideoSize.height });

  getVideoSize(): VideoSize {
    return this.videoSize();
  }

  updateVideoSize(width: number, height: number): void {
    this.videoSize.set({ width, height });
  }
}
