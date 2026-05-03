import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadRevenue } from '../../../../store/admin-statistics/admin-statistics.actions';
import { selectRevenueData } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard-header',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard-header.component.html',
  styleUrl: './admin-dashboard-header.component.scss',
})
export class AdminDashboardHeaderComponent implements OnInit {
  revenue$ = this.store.select(selectRevenueData);

  period: string = 'this_month';
  startDate?: string;
  endDate?: string;

  periods = [
    { value: 'today', label: 'Today' },
    { value: 'this_week', label: 'This Week' },
    { value: 'this_month', label: 'This Month' },
    { value: 'this_year', label: 'This Year' },
    { value: 'custom', label: 'Custom' },
  ];

  constructor(private store: Store) {}

  ngOnInit() {
    this.loadRevenue();
  }

  get periodLabel(): string {
    const p = this.periods.find(x => x.value === this.period);
  
    return p?.label || '';
  }

  onPeriodChange(period: string) {
    this.period = period;
    // dacă nu e custom, resetăm datele
    if (period !== 'custom') {
      this.startDate = this.endDate = undefined;
      this.loadRevenue();
    }
  }

  onCustomApply() {
    // validare simplă
    if (this.startDate && this.endDate && this.startDate <= this.endDate) {
      console.log(this.startDate, this.endDate);
      this.loadRevenue();
    }
  }

  private loadRevenue() {
    const payload: any = { period: this.period };
    if (this.period === 'custom') {
      payload.startDate = this.startDate;
      payload.endDate = this.endDate;
    }
    this.store.dispatch(loadRevenue(payload));
  }
}
