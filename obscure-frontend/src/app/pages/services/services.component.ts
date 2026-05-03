import { Component } from '@angular/core';

import { ServiceSectionComponent } from './service-section/service-section.component';
import { serviceSections } from '../../components/commons/services-section';
import { ServiceSchedulingComponent } from './service-scheduling/service-scheduling.component';
import { Store } from '@ngrx/store';
import { BarbersService } from '../../services/barbers/barbers.service';
import { loadBarbers } from '../../store/barbers/barbers.actions';
import { Observable } from 'rxjs';
import { selectAllBarbers } from '../../store/barbers/barbers.selectors';
import { loadServices } from '../../store/services/services.actions';


@Component({
    selector: 'app-services',
    imports: [
        ServiceSectionComponent,
        ServiceSchedulingComponent
    ],
    templateUrl: './services.component.html',
    styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services: any[] = serviceSections;

  constructor(
    private store: Store,
    private barberService: BarbersService
  ) {
    this.store.dispatch(loadBarbers());
    this.store.dispatch(loadServices());

    // this.barberService.getBarbersAvailability('67de9a8276eb8be003d67f1c', '2023-08-24', '67dea0d376eb8be003d67f25').subscribe(res => {
    //   console.log(res)
    // })
  }
}
