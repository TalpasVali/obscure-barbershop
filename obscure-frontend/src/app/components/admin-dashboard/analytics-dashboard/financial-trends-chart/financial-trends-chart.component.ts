import { Component, OnInit } from '@angular/core';
import { DynamicChartComponent, DynamicChartData } from '../../../barber-dashboard/dynamic-chart/dynamic-chart.component';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { selectEvolutionSeries } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { loadEvolution } from '../../../../store/admin-statistics/admin-statistics.actions';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-financial-trends-chart',
  standalone: true,
  imports: [DynamicChartComponent, CommonModule, FormsModule],
  templateUrl: './financial-trends-chart.component.html',
  styleUrls: ['./financial-trends-chart.component.scss']
})
export class FinancialTrendsChartComponent implements OnInit {
  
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


   chartData$: Observable<any> = this.store
    .select(selectEvolutionSeries)
    .pipe(
      map(series => {
        // dacă series e null sau undefined → folosește {}
        const s = series ?? {};
        return {
          labels: Object.keys(s),
          values: Object.values(s)
        } as DynamicChartData;
      })
    );

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.loadEvolution();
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
        this.loadEvolution();
      }
    }
  
    onCustomApply() {
      // validare simplă
      if (this.startDate && this.endDate && this.startDate <= this.endDate) {
        console.log(this.startDate, this.endDate);
        this.loadEvolution();
      }
    }
  
    private loadEvolution() {
      const payload: any = { period: this.period };
      if (this.period === 'custom') {
        payload.startDate = this.startDate;
        payload.endDate = this.endDate;
      }
      this.store.dispatch(loadEvolution(payload));
    }
}
