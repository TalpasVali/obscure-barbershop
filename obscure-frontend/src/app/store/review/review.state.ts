// src/app/state/review.state.ts
export interface Review {
    _id?: string;
    barberId: string;
    userId: string;
    rating: number;
    comment?: string;
    createdAt?: Date;
  }
  
  export interface ReviewState {
    reviews: Review[];
    loading: boolean;
    error: any;
  }
  
  export const initialReviewState: ReviewState = {
    reviews: [],
    loading: false,
    error: null,
  };
  