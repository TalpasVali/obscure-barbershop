import { createAction, props } from '@ngrx/store';
import { Review } from './review.state';

export const loadReviews = createAction(
  '[Review] Load Reviews',
  props<{ barberId: string }>()
);

export const loadReviewsSuccess = createAction(
  '[Review] Load Reviews Success',
  props<{ reviews: Review[] }>()
);

export const loadReviewsFailure = createAction(
  '[Review] Load Reviews Failure',
  props<{ error: any }>()
);

//Load reviews by userId
export const loadReviewsByUserId = createAction(
  '[Review] Load Reviews By User Id',
  props<{ userId: string }>()
);

export const loadReviewsByUserIdSuccess = createAction(
  '[Review] Load Reviews By User Id Success',
  props<{ reviews: Review[] }>()
);

export const loadReviewsByUserIdFailure = createAction(
  '[Review] Load Reviews By User Id Failure',
  props<{ error: any }>()
);


export const addReview = createAction(
  '[Review] Add Review',
  props<{ review: Review }>()
);

export const addReviewSuccess = createAction(
  '[Review] Add Review Success',
  props<{ review: Review }>()
);

export const addReviewFailure = createAction(
  '[Review] Add Review Failure',
  props<{ error: any }>()
);
