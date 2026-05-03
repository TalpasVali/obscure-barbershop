import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../../store/auth/auth.selector';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-header',
  imports: [CommonModule],
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.scss'
})
export class DashboardHeaderComponent {
  public todayAppointments = 12;
  public totalClients = 284;
  public revenue = 1250;
  public averageRating = 4.8;

  user$: Observable<any>;


  constructor(private store: Store) {
    this.user$ = this.store.select(selectUser);
    
  }

}
