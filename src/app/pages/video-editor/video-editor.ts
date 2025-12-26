import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, model, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EditImageSizeDialog } from '../../features/edit-image-size/modals/edit-image-size-dialog/edit-image-size-dialog';
import { VideoSize } from '../../types/video.type';
import { MatButtonModule } from '@angular/material/button';
import { DubDisplayer } from '../../components/dub-displayer/dub-displayer';
import { VideoService } from '../../services/video/video.service';
import { EditPersonsToDubDialog } from '../../modals/edit-persons-to-dub.dialog/edit-persons-to-dub.dialog';

@Component({
  selector: 'app-video-editor',
  imports: [CommonModule, MatButtonModule, DubDisplayer],
  templateUrl: './video-editor.html',
  styleUrl: './video-editor.scss',
})
export class VideoEditor {
  private readonly dialog = inject(MatDialog);
  private readonly videoService = inject(VideoService);

  videoSrc = model<string | null>(null);
  videoSize = model<VideoSize>(this.videoService.getVideoSize());

  @ViewChild('videoPlayer', { static: true }) videoPlayer!: ElementRef<HTMLVideoElement>;

  onFileSelected(event: Event): void {
    const { videoPlayer, videoService, videoSrc } = this;

    const input = event.target as HTMLInputElement;

    if (!input.files || !input.files[0]) {
      return;
    }

    const file = input.files[0];
    videoSrc.set(URL.createObjectURL(file));

    const videoPlayerElement = videoPlayer.nativeElement;
    videoPlayerElement.addEventListener('playing', () => {
      videoService.setVideoPlaying(true);
    });

    videoPlayerElement.addEventListener('pause', () => {
      videoService.setVideoPlaying(false);
    });

    videoPlayerElement.addEventListener('ended', () => {
      videoService.setVideoPlaying(false);
    });

    videoPlayerElement.addEventListener('timeupdate', () => {
      videoService.setVideoTimeCode(videoPlayerElement.currentTime);
    });

    videoPlayerElement.addEventListener('loadedmetadata', () => {
      videoService.setVideoDuration(videoPlayerElement.duration);
    });
  }

  openEditImageSizeDialog(): void {
    const dialogRef = this.dialog.open(EditImageSizeDialog);

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });
  }

  openEditPersonsToDubDialog(): void {
    const dialogRef = this.dialog.open(EditPersonsToDubDialog);

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });
  }

}
