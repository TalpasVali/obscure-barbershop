import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/auth/auth.selector';
import { userProfile } from '../../store/auth/auth.actions';
import { ReactiveFormsModule } from '@angular/forms';
import { UserManagementComponent } from './user-management/user-management.component';
import { BarberManagementComponent } from './barber-management/barber-management.component';
import { ServiceManagementComponent } from './service-management/service-management.component';
import { GalleryManagementComponent } from './gallery-management/gallery-management.component';
import { AnalyticsDashboardComponent } from './analytics-dashboard/analytics-dashboard.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UserManagementComponent,
    BarberManagementComponent,
    ServiceManagementComponent,
    GalleryManagementComponent,
    AnalyticsDashboardComponent
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class AdminDashboardComponent implements OnInit {
  currentUser$ = this.store.select(selectUser);

  currentSection: string = 'dashboard';

  constructor(private store: Store) { }

  ngOnInit(): void {
    this.store.dispatch(userProfile());
  }

  changeSection(section: string) {
    this.currentSection = section;
    console.log(this.currentSection);
  }
}
