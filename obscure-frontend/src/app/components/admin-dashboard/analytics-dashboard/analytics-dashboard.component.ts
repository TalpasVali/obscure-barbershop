import { Component } from '@angular/core';
import { AdminDashboardHeaderComponent } from './admin-dashboard-header/admin-dashboard-header.component';
import { FinancialTrendsChartComponent } from './financial-trends-chart/financial-trends-chart.component';
import { ClientStatsComponent } from './client-stats/client-stats.component';
import { HeatmapComponent } from './heatmap/heatmap.component';
import { BarberStatsComponent } from './barber-stats/barber-stats.component';
import { TopServicesComponent } from './top-services/top-services.component';

@Component({
  selector: 'app-analytics-dashboard',
  imports: [
    AdminDashboardHeaderComponent,
    FinancialTrendsChartComponent,
    ClientStatsComponent,
    HeatmapComponent,
    BarberStatsComponent,
    TopServicesComponent
  ],
  templateUrl: './analytics-dashboard.component.html',
  styleUrl: './analytics-dashboard.component.scss',
})
export class AnalyticsDashboardComponent {}
