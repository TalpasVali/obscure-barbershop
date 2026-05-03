import { createReducer, on } from '@ngrx/store';
import * as GalleryActions from './gallery.actions';
import { GalleryImage } from '../../components/interface/gallery-image.interface';

export interface GalleryState {
  images: GalleryImage[];
  loading: boolean;
  error: any;
}

export const initialGalleryState: GalleryState = {
  images: [],
  loading: false,
  error: null
};

export const galleryReducer = createReducer(
  initialGalleryState,
  on(GalleryActions.loadImages, state => ({ ...state, loading: true })),
  on(GalleryActions.loadImagesSuccess, (state, { images }) => ({
    ...state,
    images,
    loading: false
  })),
  on(GalleryActions.loadImagesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(GalleryActions.uploadImage, state => ({ ...state, loading: true })),
  on(GalleryActions.uploadImageSuccess, (state, { image }) => ({
    ...state,
    images: [...state.images, image],
    loading: false
  })),
  on(GalleryActions.uploadImageFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(GalleryActions.deleteImage, state => ({ ...state, loading: true })),
  on(GalleryActions.deleteImageSuccess, (state, { id }) => ({
    ...state,
    images: state.images.filter(img => img.id !== id),
    loading: false
  })),
  on(GalleryActions.deleteImageFailure, (state, { error }) => ({ ...state, loading: false, error }))
);