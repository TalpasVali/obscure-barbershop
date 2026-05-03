import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { GalleryImage } from '../../../../interface/gallery-image.interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { loadBarbers } from '../../../../../store/barbers/barbers.actions';
import { loadServices } from '../../../../../store/services/services.actions';
import { Observable } from 'rxjs';
import { selectBarberById } from '../../../../../store/barbers/barbers.selectors';
import { selectServiceById } from '../../../../../store/services/services.selectors';

@Component({
  selector: 'app-view-dialog',
  imports: [FormsModule, CommonModule],
  templateUrl: './view-dialog.component.html',
  styleUrl: './view-dialog.component.scss'
})
export class ViewDialogComponent implements OnInit {

  service$: Observable<any> = this.store.select(selectServiceById, this.data.service );

  barber$: Observable<any> = this.store.select(selectBarberById, { _id: this.data.barber });
 
  constructor(
    private dialogRef: MatDialogRef<ViewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: GalleryImage,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadBarbers());
    this.store.dispatch(loadServices());
  }

  close(): void {
    this.dialogRef.close();
  }
}
