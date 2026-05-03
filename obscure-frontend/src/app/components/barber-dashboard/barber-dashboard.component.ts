import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SidebarComponent } from './sidebar/sidebar.component';
import { DashboardHeaderComponent } from './dashboard-header/dashboard-header.component';
import { Store } from '@ngrx/store';
import { userProfile } from '../../store/auth/auth.actions';
import { Observable } from 'rxjs';
import { RevenueAnalyticsComponent } from './revenue-analytics/revenue-analytics.component';
import { AppointmentsAnalyticsComponent } from './appointments-analytics/appointments-analytics.component';
import { UpcomingAppointmentsComponent } from './upcoming-appointments/upcoming-appointments.component';
import { CalendarComponent } from './calendar/calendar.component';
import { Chart } from 'chart.js/dist';
import { ChartTabComponent } from './chart-tab/chart-tab.component';
import { AccountDetailsComponent } from './account-details/account-details.component';
import { ServiceDistributionComponent } from './service-distribution/service-distribution.component';

interface UpcomingAppointment {
  client: string;
  service: string;
  time: string;
}

interface ActivityItem {
  message: string;
  timeAgo: string;
  icon?: string;
}

@Component({
  selector: 'app-barber-dashboard',
  imports: [
    CommonModule,
    SidebarComponent,
    DashboardHeaderComponent,
    RevenueAnalyticsComponent,
    AppointmentsAnalyticsComponent,
    UpcomingAppointmentsComponent,
    CalendarComponent,
    ChartTabComponent,
    AccountDetailsComponent,
    ServiceDistributionComponent
  ],
  templateUrl: './barber-dashboard.component.html',
  styleUrl: './barber-dashboard.component.scss',
})
export class BarberDashboardComponent {

  public recentActivity: ActivityItem[] = [
    {
      message: 'Appointment Completed',
      timeAgo: '15 minutes ago',
      icon: 'check-circle',
    },
    { message: 'New Booking', timeAgo: '1 hour ago', icon: 'plus-circle' },
    { message: 'New Review', timeAgo: '2 hours ago', icon: 'star' },
  ];

  currentSelection = 'dashboard';

  constructor(private store: Store) {
    this.store.dispatch(userProfile());
  }

  onSidebarSelectionChanged(selected: string) {
    this.currentSelection = selected;
  }
}
