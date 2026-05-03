import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GalleryState } from './gallery.reducer';

export const selectGalleryState = createFeatureSelector<GalleryState>('gallery');

export const selectAllImages = createSelector(
  selectGalleryState,
  (state: GalleryState) => state.images
);
export const selectLoading = createSelector(
  selectGalleryState,
  (state: GalleryState) => state.loading
);
export const selectError = createSelector(
  selectGalleryState,
  (state: GalleryState) => state.error
);