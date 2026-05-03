// src/app/services/stats.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private baseUrl = 'http://localhost:5000/api/stats'; 

  constructor(private http: HttpClient) {}

  getRevenueStats(barberId: string, granularity: string): Observable<any[]> {
    return this.http.get<any>(`${this.baseUrl}/${barberId}/${granularity}`,).pipe(
      map(res => res.revenueStats) // extragem doar partea relevantă
    );
  }

  getAppointmentsStats(barberId: string, granularity: string): Observable<any[]> {
    return this.http.get<any>(`${this.baseUrl}/${barberId}/${granularity}`).pipe(
      map(res => res.appointmentsStats)
    );
  }
}
