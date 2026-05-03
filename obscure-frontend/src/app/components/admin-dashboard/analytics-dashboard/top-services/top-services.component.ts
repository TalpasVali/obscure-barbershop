import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, map } from 'rxjs';
import { loadServicesPopularity } from '../../../../store/admin-statistics/admin-statistics.actions';
import { selectServicesPopularityData } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { ServicePopularity } from '../../../../store/admin-statistics/admin-statistics.state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-services',
  imports: [CommonModule],
  templateUrl: './top-services.component.html',
  styleUrl: './top-services.component.scss'
})
export class TopServicesComponent implements OnInit {
  services$: Observable<ServicePopularity[] | null>;
  podium$: Observable<ServicePopularity[] | undefined>;
  maxCount$: Observable<number>;

  constructor(private store: Store) {
    this.services$ = this.store.select(selectServicesPopularityData);
    this.podium$ = this.services$.pipe(
      map(list => list?.slice(0, 3))
    );
    this.maxCount$ = this.podium$.pipe(
      map(arr => arr?.length ? Math.max(...arr.map(s => s.count)) : 0)
    );
  }

  ngOnInit() {
    this.store.dispatch(loadServicesPopularity());
  }
}
