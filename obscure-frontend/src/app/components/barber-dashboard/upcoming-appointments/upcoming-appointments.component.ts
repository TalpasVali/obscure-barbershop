import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadUpcomingAppointments } from '../../../store/appointments/appointments.actions';
import { selectUser } from '../../../store/auth/auth.selector';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { selectUpcomingAppointments } from '../../../store/appointments/appointments.selectors';

@Component({
  selector: 'app-upcoming-appointments',
  imports: [CommonModule],
  templateUrl: './upcoming-appointments.component.html',
  styleUrl: './upcoming-appointments.component.scss',
})
export class UpcomingAppointmentsComponent {
  userId!: string;

  upcomingAppointments$!: Observable<any>;

  constructor(private store: Store) {
    this.store.select(selectUser).subscribe((user) => {
      if (user) {
        this.userId = user._id;
        this.store.dispatch(
          loadUpcomingAppointments({ barberId: this.userId })
        );
        this.upcomingAppointments$ = this.store.select(
          selectUpcomingAppointments
        );
      }
    });
  }
}
