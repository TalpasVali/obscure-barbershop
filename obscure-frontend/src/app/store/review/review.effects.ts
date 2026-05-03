// src/app/state/review.effects.ts
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as ReviewActions from './review.actions';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ReviewService } from '../../services/review/review.service';

@Injectable()
export class ReviewEffects {
  constructor(
    private actions$: Actions,
    private reviewService: ReviewService
  ) {}

  loadReviews$ = createEffect(() => this.actions$.pipe(
    ofType(ReviewActions.loadReviews),
    mergeMap(action =>
      this.reviewService.getReviewsByBarber(action.barberId).pipe(
        map(reviews => ReviewActions.loadReviewsSuccess({ reviews })),
        catchError(error => of(ReviewActions.loadReviewsFailure({ error })))
      )
    )
  ));

  // Load reviews by userId
  loadReviewsByUserId$ = createEffect(() => this.actions$.pipe(
    ofType(ReviewActions.loadReviewsByUserId),
    mergeMap(action =>
      this.reviewService.getReviewsByUserId(action.userId).pipe(
        map(reviews => ReviewActions.loadReviewsByUserIdSuccess({ reviews })),
        catchError(error => of(ReviewActions.loadReviewsByUserIdFailure({ error })))
      )
    )
  ));

  addReview$ = createEffect(() => this.actions$.pipe(
    ofType(ReviewActions.addReview),
    mergeMap(action =>
      this.reviewService.addReview(action.review).pipe(
        map(review => ReviewActions.addReviewSuccess({ review })),
        catchError(error => of(ReviewActions.addReviewFailure({ error })))
      )
    )
  ));
}
