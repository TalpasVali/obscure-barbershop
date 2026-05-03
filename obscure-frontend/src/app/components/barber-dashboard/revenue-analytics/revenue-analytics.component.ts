import { Component, OnInit, OnDestroy } from '@angular/core';
import { DynamicChartComponent } from '../dynamic-chart/dynamic-chart.component';
import { Store } from '@ngrx/store';
import { map, Subject, takeUntil } from 'rxjs';
import { loadRevenueStats } from '../../../store/stats/stats.actions'; // ✅ noul import corect
import { selectRevenueStats } from '../../../store/stats/stats.selectors';
import { CommonModule } from '@angular/common';
import { selectUser } from '../../../store/auth/auth.selector';

@Component({
  selector: 'app-revenue-analytics',
  standalone: true,
  imports: [DynamicChartComponent, CommonModule],
  templateUrl: './revenue-analytics.component.html',
  styleUrl: './revenue-analytics.component.scss'
})
export class RevenueAnalyticsComponent implements OnInit, OnDestroy {

  userId!: string;
  buttonLabel: string = 'week';

  revenueChartData$ = this.store.select(selectRevenueStats).pipe(
    map((stats) => ({
      labels: stats.map((stat) => stat.date),
      values: stats.map((stat) => stat.totalRevenue),
    }))
  );

  private destroy$ = new Subject<void>();

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.select(selectUser)
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (user) {
          this.userId = user._id;
          this.store.dispatch(loadRevenueStats({ barberId: this.userId, granularity: this.buttonLabel }));
        }
      });
  }

  changeGranularity(granularity: string) {
    this.buttonLabel = granularity;
    this.store.dispatch(loadRevenueStats({ barberId: this.userId, granularity }));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
