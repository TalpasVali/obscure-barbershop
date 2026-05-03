import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { loadClientStats } from '../../../../store/admin-statistics/admin-statistics.actions';
import { ClientStats } from '../../../../store/admin-statistics/admin-statistics.state';
import { selectClientStatsData } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-stats',
  imports: [CommonModule],
  templateUrl: './client-stats.component.html',
  styleUrl: './client-stats.component.scss'
})
export class ClientStatsComponent {
  stats$:   Observable<ClientStats | null> = this.store.select(selectClientStatsData);
 
  constructor(private store: Store) {}

  ngOnInit() {
    this.store.dispatch(loadClientStats());
  }
}
