import { Component, OnInit } from '@angular/core';
import { AppointmentsAnalyticsComponent } from '../appointments-analytics/appointments-analytics.component';
import { RevenueAnalyticsComponent } from '../revenue-analytics/revenue-analytics.component';
import { DynamicChartComponent } from '../dynamic-chart/dynamic-chart.component';
import { map, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { selectUser } from '../../../store/auth/auth.selector';
import { Store } from '@ngrx/store';
import { selectAppointmentsStats } from '../../../store/stats/stats.selectors';

@Component({
  selector: 'app-chart-tab',
  imports: [
    DynamicChartComponent,
    CommonModule
  ],
  templateUrl: './chart-tab.component.html',
  styleUrl: './chart-tab.component.scss'
})
export class ChartTabComponent implements OnInit{
  chartData$!: Observable<any>
  userId!: string;

  topServices: any[] = [];

  topServicesDataToChart: any;

  constructor(private store: Store) {
   this.store.select(selectUser).subscribe(user => {
         if(user) {
           this.userId = user._id;
          //  this.topServices = user.topServices;
           console.log(this.topServices);

           this.topServicesDataToChart = {
            labels: this.topServices.map(service => service.service),
            values: this.topServices.map(service => service.percentage)
          };
          //  this.store.dispatch(loadStats({ barberId: this.userId, granularity: 'week' }));
         }
         
       });
      this.chartData$ = this.store.select(selectAppointmentsStats).pipe(
       map((stats) => ({
         labels: stats.map((stat) => stat.date),
         values: stats.map((stat) => stat.totalAppointments),
       }))
      );
  }

  ngOnInit(): void {
    
  }
}
