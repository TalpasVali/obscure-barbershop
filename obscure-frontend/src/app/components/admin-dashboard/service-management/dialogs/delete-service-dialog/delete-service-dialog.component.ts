import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DeleteBarberDialogComponent } from '../../../barber-management/dialogs/delete-barber-dialog/delete-barber-dialog.component';

@Component({
  selector: 'app-delete-service-dialog',
  imports: [],
  templateUrl: './delete-service-dialog.component.html',
  styleUrl: './delete-service-dialog.component.scss',
})
export class DeleteServiceDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteBarberDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
  confirm(): void {
    this.dialogRef.close(true);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
