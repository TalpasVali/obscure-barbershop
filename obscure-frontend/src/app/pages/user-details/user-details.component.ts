import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../store/auth/auth.selector';
import { selectBarberById } from '../../store/barbers/barbers.selectors';
import { Barber } from '../../store/barbers/barbers.state';
import { Service } from '../../store/services/services.state';
import { selectServiceById } from '../../store/services/services.selectors';
import { loadBarbers } from '../../store/barbers/barbers.actions';
import { loadServices } from '../../store/services/services.actions';
import { loadAppointmentsByUserId, cancelAppointment } from '../../store/appointments/appointments.actions';
import {
  addReview,
} from '../../store/review/review.actions';
import {
  selectAppointmentDetails,
} from '../../store/appointments/appointments.selectors';
import { AccountType } from '../../components/commons/enums/account-type.enum';

@Component({
  selector: 'app-user-details',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss',
})
export class UserDetailsComponent {
  accountType!: AccountType;

  profileForm: FormGroup;

  activeView: string = 'profile';

  user$: Observable<any>;

  userId: string = '';

  date: Date = new Date();

  isEditing: boolean = false;

  barber$!: Observable<Barber | undefined>;

  service$!: Observable<Service | undefined>;

  appointmentsDetails$!: Observable<any>;

  barberId: string | null = '';

  serviceId: string | null = '';

  reviewSubmitted: { [appointmentId: string]: boolean } = {};

  stars = [1, 2, 3, 4, 5];

  hoverRatings: { [appointmentId: string]: number } = {};

  selectedRatings: { [appointmentId: string]: number } = {};

  reviewComments: { [appointmentId: string]: string } = {};

  constructor(private formBuilder: FormBuilder, private store: Store) {

    this.profileForm = this.formBuilder.group({
      name: [''],
      phone: [''],
      email: [''],
      password: [''],
    });

    this.store.dispatch(loadBarbers());
    this.store.dispatch(loadServices());

    this.user$ = this.store.select(selectUser);
    this.user$.subscribe((user) => {
      this.userId = user?._id;
      if (user) {
        this.profileForm = this.formBuilder.group({
          name: [user.name],
          phone: [user.phone],
          email: [user.email],
          password: [user.password],
        });
          this.store.dispatch(loadAppointmentsByUserId({ userId: user._id }));

          this.appointmentsDetails$ = this.store.select(selectAppointmentDetails);

        this.appointmentsDetails$.subscribe((appointments) => {console.log(appointments);});


          this.serviceId = user.preferences.favoriteServices.service;
          this.barberId = user.preferences.preferredBarber.barber;

          if (this.barberId) {
            this.barber$ = this.store.select(selectBarberById, {
              _id: this.barberId,
            });
          }
          if (this.serviceId) {
            this.service$ = this.store.select(selectServiceById, this.serviceId);
          }
      
      }
    });
  }

  editProfile() {
    this.isEditing = !this.isEditing;
  }

  save() {
    this.isEditing = !this.isEditing;
  }

  setActiveView(view: string) {
    this.activeView = view;
  }

  onStarHover(rating: number, appointmentId: string) {
    if (!this.selectedRatings[appointmentId]) {
      this.hoverRatings[appointmentId] = rating;
    }
  }
  
  resetHover(appointmentId: string): void {
    if (!this.selectedRatings[appointmentId]) {
      this.hoverRatings[appointmentId] = 0;
    }
  }

  setRating(rating: number, barberId: string, appointmentId: string) {

    this.selectedRatings[appointmentId] = rating;
  }

  submitReview(appointment: any) {
    const appointmentId = appointment._id;
    const rating = this.hoverRatings[appointmentId];
    const comment = this.reviewComments[appointmentId] || '';

    const review = {
      rating: rating,
      barberId: appointment.barber._id,
      userId: this.userId,
      appointmentId: appointmentId,
      comment: comment,
    };

    this.store.dispatch(addReview({ review }));
    this.reviewSubmitted[appointmentId] = true;
  }

  cancelAppointment(appointment: any) {
    this.store.dispatch(cancelAppointment({ appointmentId: appointment._id, barberId: appointment.barber._id }));
  }
}
