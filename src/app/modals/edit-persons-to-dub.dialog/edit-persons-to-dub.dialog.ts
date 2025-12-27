import { Component, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DubService } from '../../services/dub/dub.service';
import { MatSelectModule } from '@angular/material/select';
import { KeyValuePipe } from '@angular/common';
import { dubColors, DubPerson } from '../../types/dub.type';

@Component({
  selector: 'app-edit-persons-to-dub.dialog',
 imports: [
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatSelectModule,
    KeyValuePipe
  ],
  templateUrl: './edit-persons-to-dub.dialog.html',
  styleUrl: './edit-persons-to-dub.dialog.scss',
})
export class EditPersonsToDubDialog {
  private readonly dialogRef = inject(MatDialogRef<EditPersonsToDubDialog>);
  private readonly dubService = inject(DubService)

  protected readonly dubColors = dubColors;

  protected personsToDub = model(this.dubService.getPersonsToDub()());

  protected addNewPerson(): void {
    const { personsToDub } = this;

    const newPerson: DubPerson = { name: '', color: dubColors.red };
    personsToDub.set([...personsToDub(), newPerson]);
  }

  protected removePerson(index: number): void {
    const { personsToDub } = this;

    const updatedPersons = personsToDub().filter((_, i) => i !== index);
    if (updatedPersons.length === 0) {
      return;
    }

    personsToDub.set(updatedPersons);
  }

  private closeDialog(): void {
    this.dialogRef.close();
  }

  onClose() {
    this.closeDialog()
  }

  onSave() {
    this.dubService.setPersonsToDub(this.personsToDub());
    this.closeDialog()
  }
}
