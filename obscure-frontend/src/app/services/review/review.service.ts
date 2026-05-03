// src/app/services/review.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Review } from '../../store/review/review.state';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = 'http://localhost:5000/api/reviews'; // ajustează după nevoie

  constructor(private http: HttpClient) {}

  getReviewsByBarber(barberId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/barber/${barberId}`);
  }

  getReviewsByUserId(userId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/user/${userId}`);
  }

  addReview(review: Review): Observable<Review> {
    return this.http.post<Review>(this.apiUrl, review);
  }
}
