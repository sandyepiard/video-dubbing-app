import { Component, inject, model } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { defaultVideoSize } from '../../../../constants/video.const';
import { VideoService } from '../../services/video/video.service';

@Component({
  selector: 'app-edit-image-size-dialog',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
  ],
  templateUrl: './edit-image-size-dialog.html',
  styleUrl: './edit-image-size-dialog.scss',
})
export class EditImageSizeDialog {
  private readonly dialogRef = inject(MatDialogRef<EditImageSizeDialog>);
  private readonly videoService = inject(VideoService)

  private readonly currVideoSize = this.videoService.getVideoSize();

  readonly width = model(this.currVideoSize.width);
  readonly height = model(this.currVideoSize.height);

  private closeDialog(): void {
    this.dialogRef.close();
  }

  onClose() {
    this.closeDialog()
  }

  onSave() {
    const { width, height } = this

    this.videoService.updateVideoSize(width(), height())
    this.closeDialog()
  }
}
