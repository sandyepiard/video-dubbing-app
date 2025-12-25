import { CommonModule } from '@angular/common';
import { Component, inject, model } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EditImageSizeDialog } from '../../features/edit-image-size/modals/edit-image-size-dialog/edit-image-size-dialog';
import { VideoSize } from '../../types/video.type';
import { VideoService } from '../../features/edit-image-size/services/video/video.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-video-editor',
  imports: [CommonModule, MatButtonModule],
  templateUrl: './video-editor.html',
  styleUrl: './video-editor.scss',
})
export class VideoEditor {
  private readonly dialog = inject(MatDialog);
  private readonly videoService = inject(VideoService)

  videoSrc = model<string | null>(null);
  videoSize = model<VideoSize>(this.videoService.getVideoSize());

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (!input.files || !input.files[0]) {
      return
    }

    const file = input.files[0];
    this.videoSrc.set(URL.createObjectURL(file));
  }

  openEditImageSizeDialog(): void {
    const dialogRef = this.dialog.open(EditImageSizeDialog);

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });
  }
}
