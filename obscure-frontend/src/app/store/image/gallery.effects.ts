import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { mergeMap, map, catchError } from 'rxjs/operators';
import * as GalleryActions from './gallery.actions';
import { ImageService } from '../../services/gallery/image.service';


@Injectable()
export class GalleryEffects {
  loadImages$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GalleryActions.loadImages),
      mergeMap(() =>
        this.imageService.getImages().pipe(
          map(images => GalleryActions.loadImagesSuccess({ images })),
          catchError(error => of(GalleryActions.loadImagesFailure({ error })))
        )
      )
    )
  );

  uploadImage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GalleryActions.uploadImage),
      mergeMap(action =>
        this.imageService.uploadImage(action.file, action.barber, action.serviceType, action.tags).pipe(
          map(image => GalleryActions.uploadImageSuccess({ image })),
          catchError(error => of(GalleryActions.uploadImageFailure({ error })))
        )
      )
    )
  );

  uploadImageSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(GalleryActions.uploadImageSuccess),
        map(() => GalleryActions.loadImages())
      )
  );

  deleteImage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GalleryActions.deleteImage),
      mergeMap(action =>
        this.imageService.deleteImage(action.id).pipe(
          map(() => GalleryActions.deleteImageSuccess({ id: action.id })),
          catchError(error => of(GalleryActions.deleteImageFailure({ error })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private imageService: ImageService) {}
}