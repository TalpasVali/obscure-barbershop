import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadBarberPerformances } from '../../../../store/admin-statistics/admin-statistics.actions';
import { BarberPerformance } from '../../../../store/admin-statistics/admin-statistics.state';
import { Observable } from 'rxjs';
import { selectBarberPerformancesData } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barber-stats',
  imports: [CommonModule, FormsModule],
  templateUrl: './barber-stats.component.html',
  styleUrl: './barber-stats.component.scss'
})
export class BarberStatsComponent {

  performances$: Observable<BarberPerformance[]> = this.store.select(selectBarberPerformancesData);
  
   // starea curentă a filtrelor
   period: string = 'this_month';
   startDate?: string;
   endDate?: string;
  
   periods = [
    { value: 'today',      label: 'Today' },
    { value: 'this_week',  label: 'This Week' },
    { value: 'this_month', label: 'This Month' },
    { value: 'this_year',  label: 'This Year' },
    { value: 'custom',     label: 'Custom' }
  ];

  constructor(private store: Store) { 

  }

  ngOnInit() {
    this.loadPerformances();
  }

  onPeriodChange(period: string) {
    this.period = period;
    // dacă nu e custom, resetăm datele
    if (period !== 'custom') {
      this.startDate = this.endDate = undefined;
      this.loadPerformances();
    }
  }

  onCustomApply() {
    // validare simplă
    if (this.startDate && this.endDate && this.startDate <= this.endDate) {
      this.loadPerformances();
    }
  }

  private loadPerformances() {
    const payload: any = { period: this.period };
    if (this.period === 'custom') {
      payload.startDate = this.startDate;
      payload.endDate   = this.endDate;
    }
    this.store.dispatch(loadBarberPerformances(payload));
  }
}
