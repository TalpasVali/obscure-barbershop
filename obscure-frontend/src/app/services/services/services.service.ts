import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Service } from '../../store/services/services.state';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {
  apiUrl = 'http://localhost:5000/api/services';

  constructor(
    private http: HttpClient
  ) { }

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}`);
  }

  getServiceById(serviceId: string): Observable<Service> {
    return this.http.get<Service>(`${this.apiUrl}/${serviceId}`);
  }

  createService(service: Service): Observable<Service> {
    return this.http.post<Service>(`${this.apiUrl}`, service);
  }

  updateService(serviceId: string, service: Service): Observable<Service> {
    return this.http.put<Service>(`${this.apiUrl}/${serviceId}`, service);
  }

  deleteService(serviceId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${serviceId}`);
  }
}
