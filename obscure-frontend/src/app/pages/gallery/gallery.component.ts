import { Component } from '@angular/core';
import { loadImages } from '../../store/image/gallery.actions';
import { selectAllImages } from '../../store/image/gallery.selectors';
import { select, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { GalleryImage } from '../../components/interface/gallery-image.interface';
import { CommonModule } from '@angular/common';
import { loadBarbers } from '../../store/barbers/barbers.actions';
import { loadServices } from '../../store/services/services.actions';
import { selectAllBarbers } from '../../store/barbers/barbers.selectors';
import { selectAllServices } from '../../store/services/services.selectors';
import { BarberNamePipe } from '../../components/commons/pipe/barber-name.pipe';
import { ServiceNamePipe } from '../../components/commons/pipe/service-name.pipe';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule, BarberNamePipe, ServiceNamePipe],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  gallery$: Observable<GalleryImage[]> = this.store.select(selectAllImages);

  // barberMap$: Observable<{[id: string]: string}> = this.store.pipe(select(selectAllBarbers));
  // serviceMap$: Observable<{[id: string]: string}> = this.store.pipe(select(selectAllServices));
  barbers$: Observable<any> = this.store.select(selectAllBarbers);
  services$: Observable<any> = this.store.select(selectAllServices);

  constructor(private store: Store) {}

  ngOnInit(): void {

    this.store.dispatch(loadImages());
    this.store.dispatch(loadBarbers());
    this.store.dispatch(loadServices());
  }

  getServiceName(serviceId: string) {
   console.log(serviceId);
  }

}
