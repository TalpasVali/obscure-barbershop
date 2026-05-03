import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment } from '../../store/appointments/appointments.state';

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {

  private apiUrl = 'http://localhost:5000/api/appointments';

  constructor(
    private http: HttpClient
  ) { }

  getAppointments(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getAppointmentsByUserId(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }

  getAppointmentsByBarberId(barberId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/barber/${barberId}`);
  }

  postAppointments(appointments: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, { appointments })
  }

  cancelAppointments(appointmentId: string, barberId: string) {
    return this.http.post(`${this.apiUrl}/${appointmentId}/cancel`, { barberId })
  }

  getUpcomingAppointments(barberId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/upcoming/${barberId}`);
  }

}
