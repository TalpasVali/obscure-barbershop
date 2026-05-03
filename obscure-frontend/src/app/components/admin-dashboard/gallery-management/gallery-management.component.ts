// gallery-management.component.ts

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { GalleryImage } from '../../interface/gallery-image.interface';
import { UploadDialogComponent } from './dialogs/upload-dialog/upload-dialog.component';
import { ViewDialogComponent } from './dialogs/view-dialog/view-dialog.component';

import {
  loadImages,
  uploadImage,
  deleteImage
} from '../../../store/image/gallery.actions';
import { selectAllImages } from '../../../store/image/gallery.selectors';

@Component({
  selector: 'app-gallery-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery-management.component.html',
  styleUrls: ['./gallery-management.component.scss']
})
export class GalleryManagementComponent implements OnInit {
  /** Observabil de imagini din Store */
  gallery$: Observable<GalleryImage[]> =
    this.store.select(selectAllImages);

  /** Opțional: indicator de loading */
  // loading$ = this.store.select(selectGalleryLoading);

  constructor(
    private dialog: MatDialog,
    private store: Store
  ) {}

  ngOnInit(): void {
    // declanșează efectul care va aduce imaginile
    this.store.dispatch(loadImages());
  }

  openUploadDialog(): void {
    const ref = this.dialog.open(UploadDialogComponent, {
      width: '500px'
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        // dispechem un action de upload; efectul va reîncărca lista la final
        this.store.dispatch(uploadImage({
          file:        result.file,
          barber:      result.barber,
          serviceType: result.serviceType,
          tags:        result.tags
        }));
      }
    });
  }

  openViewDialog(image: GalleryImage): void {
    this.dialog.open(ViewDialogComponent, {
      width: '800px',
      data: image
    });
  }

  deleteImage(id: string): void {
    // dispechem action-ul de ştergere; efectul actualizează lista
    this.store.dispatch(deleteImage({ id }));
  }
}
