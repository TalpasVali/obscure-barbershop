import { createAction, props } from "@ngrx/store";
import { GalleryImage } from "../../components/interface/gallery-image.interface";

export const loadImages = createAction('[Gallery] Load Images');
export const loadImagesSuccess = createAction(
  '[Gallery] Load Images Success',
  props<{ images: GalleryImage[] }>()
);
export const loadImagesFailure = createAction(
  '[Gallery] Load Images Failure',
  props<{ error: any }>()
);

export const uploadImage = createAction(
  '[Gallery] Upload Image',
  props<{ file: File; barber: string; serviceType: string; tags: string }>()
);
export const uploadImageSuccess = createAction(
  '[Gallery] Upload Image Success',
  props<{ image: GalleryImage }>()
);
export const uploadImageFailure = createAction(
  '[Gallery] Upload Image Failure',
  props<{ error: any }>()
);

export const deleteImage = createAction(
  '[Gallery] Delete Image',
  props<{ id: string }>()
);
export const deleteImageSuccess = createAction(
  '[Gallery] Delete Image Success',
  props<{ id: string }>()
);
export const deleteImageFailure = createAction(
  '[Gallery] Delete Image Failure',
  props<{ error: any }>()
);