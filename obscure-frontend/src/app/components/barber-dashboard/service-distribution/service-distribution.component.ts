import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadServiceDistributionStats } from '../../../store/stats/stats.actions';

@Component({
  selector: 'app-service-distribution',
  imports: [],
  templateUrl: './service-distribution.component.html',
  styleUrl: './service-distribution.component.scss'
})
export class ServiceDistributionComponent {
constructor(private store: Store) { 
    // Dispatch action to load service distribution stats
    this.store.dispatch(loadServiceDistributionStats({ barberId: '67e6852e8bf87959edeb2143', granularity: 'week' }));
  }
}
