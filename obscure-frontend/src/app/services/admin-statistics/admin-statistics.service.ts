import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  EvolutionSeries,
  Heatmap,
  RevenueStats,
} from '../../store/admin-statistics/admin-statistics.state';

@Injectable({
  providedIn: 'root',
})
export class AdminStatisticsService {
  private base = 'http://localhost:5000/api/admin/stats';

  constructor(private http: HttpClient) {}

  // period: 'today'|'this_week'|'this_month'|'this_year'|'custom'
  // opțional startDate, endDate în format 'YYYY-MM-DD'
  getRevenue(
    period: string,
    startDate?: string,
    endDate?: string
  ): Observable<RevenueStats> {
    let params = new HttpParams().set('period', period);
    if (period === 'custom' && startDate && endDate) {
      params = params.set('startDate', startDate).set('endDate', endDate);
    }
    return this.http.get<any>(`${this.base}/revenue`, { params });
  }

  // Evolution Series
  getSeries(
    period: string,
    startDate?: string,
    endDate?: string
  ): Observable<EvolutionSeries> {
    let params = new HttpParams().set('period', period);
    if (period === 'custom' && startDate && endDate) {
      params = params.set('startDate', startDate).set('endDate', endDate);
    }
    return this.http.get<EvolutionSeries>(`${this.base}/revenue/evolution`, {
      params,
    });
  }

  // Weekly Client Heatmap
  getWeeklyClientHeatmap(): Observable<Heatmap> {
    return this.http.get<Heatmap>(`${this.base}/occupancy/heatmap`);
  }

  // Barbers Performance
  getBarbersPerformance( period: string,
    startDate?: string,
    endDate?: string): Observable<any> {
      let params = new HttpParams().set('period', period);
      if (period === 'custom' && startDate && endDate) {
        params = params.set('startDate', startDate).set('endDate', endDate);
      }
    return this.http.get<any>(`${this.base}/barbers/performance`, { params });
  }

  // Clients Statistics
  getClientsStatistics(): Observable<any> {
    return this.http.get<any>(`${this.base}/clients`);
  }

  // Top Services
  getTopServices(): Observable<any> {
    return this.http.get<any>(`${this.base}/services/popularity`);
  }

}
