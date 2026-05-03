// src/app/state/review.reducer.ts
import { createReducer, on } from '@ngrx/store';
import * as ReviewActions from './review.actions';
import { ReviewState, initialReviewState } from './review.state';

export const reviewReducer = createReducer(
  initialReviewState,
  on(ReviewActions.loadReviews, (state) => ({ ...state, loading: true })),
  on(ReviewActions.loadReviewsSuccess, (state, { reviews }) => ({
    ...state,
    reviews,
    loading: false,
  })),
  on(ReviewActions.loadReviewsFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),

  // Get by id
  on(ReviewActions.loadReviewsByUserId, (state) => ({ ...state, loading: true })),
  on(ReviewActions.loadReviewsByUserIdSuccess, (state, { reviews }) => ({
    ...state,
    reviews,
    loading: false,
  })),
  on(ReviewActions.loadReviewsByUserIdFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  })),


  on(ReviewActions.addReview, (state) => ({ ...state, loading: true })),
  on(ReviewActions.addReviewSuccess, (state, { review }) => ({
    ...state,
    reviews: [...state.reviews, review],
    loading: false,
  })),
  on(ReviewActions.addReviewFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false,
  }))
);
