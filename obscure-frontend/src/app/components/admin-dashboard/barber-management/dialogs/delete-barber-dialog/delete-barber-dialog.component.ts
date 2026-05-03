import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-barber-dialog',
  imports: [],
  templateUrl: './delete-barber-dialog.component.html',
  styleUrl: './delete-barber-dialog.component.scss'
})
export class DeleteBarberDialogComponent {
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
