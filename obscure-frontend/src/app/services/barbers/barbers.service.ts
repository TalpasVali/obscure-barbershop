import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BarberAvailability } from '../../store/barbers/barbers.state';

@Injectable({
  providedIn: 'root'
})
export class BarbersService {
  private baseUrl = 'http://localhost:5000/api/barbers';
  constructor(private http: HttpClient) { }

  getBarbers(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }

  getBarbersAvailability(barberAvailability: BarberAvailability): Observable<any> {
    return this.http.get<any>(`http://localhost:5000/api/availability/${barberAvailability.barberId}?date=${barberAvailability.date}&serviceId=${barberAvailability.serviceId}`)
  }

  updateBarberAccount(id: string, barber: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${id}`, barber);
  }

  deleteBarber(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }

  addbarber(barber: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, barber);
  }

  getServiceDistributionStats(barberId: string, period: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/distribution/${barberId}`, { params: { period } });
  }
}
