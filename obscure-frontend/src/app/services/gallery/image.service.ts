import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GalleryImage } from '../../components/interface/gallery-image.interface';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private baseUrl = 'http://localhost:5000/api/images';

  constructor(private http: HttpClient) {}

  getImages(): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(this.baseUrl);
  }

  uploadImage(
    file: File,
    barber: string,
    serviceType: string,
    tags: string
  ): Observable<GalleryImage> {
    const formData = new FormData();
    console.log(file)
    formData.append('image', file);
    formData.append('barber', barber);
    formData.append('service', serviceType);
    formData.append('tags', tags);
    return this.http.post<GalleryImage>(this.baseUrl, formData);
  }

  deleteImage(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
