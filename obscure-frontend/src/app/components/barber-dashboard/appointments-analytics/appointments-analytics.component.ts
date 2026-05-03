import { Component, OnInit, OnDestroy } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { Observable, Subject, map, takeUntil } from 'rxjs';
import { selectUser } from '../../../store/auth/auth.selector';
import { loadAppointmentsStats } from '../../../store/stats/stats.actions'; // ✅ noua acțiune
import { selectAppointmentsStats } from '../../../store/stats/stats.selectors';
import { CommonModule } from '@angular/common';
import { DynamicChartComponent } from '../dynamic-chart/dynamic-chart.component';

@Component({
  selector: 'app-appointments-analytics',
  standalone: true,
  imports: [CommonModule, DynamicChartComponent],
  templateUrl: './appointments-analytics.component.html',
  styleUrl: './appointments-analytics.component.scss'
})
export class AppointmentsAnalyticsComponent implements OnInit, OnDestroy {
  userId!: string;
  buttonLabel: string = 'week';
  private destroy$ = new Subject<void>();

  revenueChartData$: Observable<any> = this.store.select(selectAppointmentsStats).pipe(
    map((stats) => ({
      labels: stats.map((stat) => stat.date),
      values: stats.map((stat) => stat.totalAppointments),
    }))
  );

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.select(selectUser)
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        if (user) {
          this.userId = user._id;
          this.store.dispatch(loadAppointmentsStats({ barberId: this.userId, granularity: this.buttonLabel }));
        }
      });
  }

  changeGranularity(granularity: string): void {
    this.buttonLabel = granularity;
    this.store.dispatch(loadAppointmentsStats({ barberId: this.userId, granularity }));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
