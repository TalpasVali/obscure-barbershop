import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { selectBarberById } from '../../../store/barbers/barbers.selectors';
import { CommonModule } from '@angular/common';
import { Barber } from '../../../store/barbers/barbers.state';
import {
  getServiceById,
  loadServices,
} from '../../../store/services/services.actions';
import { selectServiceById } from '../../../store/services/services.selectors';
import { Service } from '../../../store/services/services.state';
import { loadBarbers } from '../../../store/barbers/barbers.actions';

@Component({
  selector: 'app-master-details',
  imports: [CommonModule],
  templateUrl: './master-details.component.html',
  styleUrl: './master-details.component.scss',
})
export class MasterDetailsComponent implements OnInit {
  barberId!: string;

  barber$!: Observable<any>;

  stars: number[] = [1, 2, 3, 4, 5];

  serviceName: string | undefined = ''

  constructor(private store: Store, private route: ActivatedRoute) {
    this.barberId = this.route.snapshot.params['id'];

    this.store.dispatch(loadBarbers());

    this.barber$ = this.store.select(selectBarberById, { _id: this.barberId });

    this.store.dispatch(loadServices());
  }

  ngOnInit(): void {
    // this.getServiceById('67e6b5668300ffa05cb52d88')
  }

  getStarType(index: number, rating: number): 'full' | 'half' | 'empty' {
    if (rating >= index + 1) {
      return 'full';
    } else if (rating > index && rating < index + 1) {
      return 'half';
    } else {
      return 'empty';
    }
  }

  // Calculează maximul din topServices pentru a determina scara procentuală
  maxServiceCount(barber: Barber): number {
    if (barber.topServices && barber.topServices.length > 0) {
      return barber.topServices.reduce((sum, ts) => sum + ts.count, 0);
    }
    return 1; // prevenim diviziunea cu zero
  }

  // Calculează procentajul ca un string cu "%" (ex: "90%")
  computePercent(count: number, max: number): string {
    return Math.round((count / max) * 100) + '%';
  }

  getServiceById(serviceId: string): string | undefined {
     this.store.select(selectServiceById, serviceId ).subscribe(service => this.serviceName = service?.name);
    return this.serviceName
    }
}
