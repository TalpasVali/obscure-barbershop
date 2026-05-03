// src/app/state/review.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ReviewState } from './review.state';

export const selectReviewState = createFeatureSelector<ReviewState>('reviews');

export const selectAllReviews = createSelector(
  selectReviewState,
  (state: ReviewState) => state.reviews
);

export const selectReviewLoading = createSelector(
  selectReviewState,
  (state: ReviewState) => state.loading
);

export const selectReviewError = createSelector(
  selectReviewState,
  (state: ReviewState) => state.error
);
