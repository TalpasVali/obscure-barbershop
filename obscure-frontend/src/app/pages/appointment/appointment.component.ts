import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Store } from '@ngrx/store';
import { map, Observable, tap } from 'rxjs';
import { loadServices } from '../../store/services/services.actions';
import {
  loadBarberAvailability,
  loadBarbers,
} from '../../store/barbers/barbers.actions';
import { selectAllServices } from '../../store/services/services.selectors';
import {
  selectAllBarbers,
  selectAvailability,
} from '../../store/barbers/barbers.selectors';
import { BarberAvailability } from '../../store/barbers/barbers.state';
import { createAppointment } from '../../store/appointments/appointments.actions';
import { userProfile } from '../../store/auth/auth.actions';
import { selectUser } from '../../store/auth/auth.selector';
import { User } from '../../store/auth/auth.state';

@Component({
  selector: 'app-appointment',
  imports: [ReactiveFormsModule, CommonModule, NgbModule],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.scss',
})
export class AppointmentComponent {
  appointmentForm: FormGroup = new FormGroup({});

  services$: Observable<any>;

  barbers$: Observable<any>;

  times$: Observable<any>;

  dayNames: string[] = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  stars: number[] = [1, 2, 3, 4, 5];

  currentUser: any;

  currentYear!: number;
  currentMonth!: number;
  monthName!: string;
  calendarDays: {
    date: number;
    isCurrentMonth: boolean;
    isPast: boolean;
    isToday: boolean;
  }[] = [];

  formObj: BarberAvailability = {
    barberId: '',
    serviceId: '',
    date: '',
  };

  constructor(private fb: FormBuilder, private store: Store) {
    this.store.dispatch(loadServices());

    this.store.dispatch(loadBarbers());

    this.store.dispatch(userProfile());

    this.services$ = this.store.select(selectAllServices);

    this.barbers$ = this.store.select(selectAllBarbers);

    this.times$ = this.store.select(selectAvailability);

    this.store
      .select(selectUser)
      .subscribe((user) => (this.currentUser = user));
  }

  ngOnInit(): void {
    this.appointmentForm = this.fb.group({
      selectedService: [],
      selectedBarber: [],
      selectedDate: [],
      selectedTime: [],
      name: [],
      phone: [],
      email: [],
    });

    this.appointmentForm.valueChanges.subscribe((changes) => {
      if (
        changes.selectedBarber &&
        changes.selectedService &&
        changes.selectedDate
      ) {
        this.formObj = {
          barberId: changes.selectedBarber._id,
          serviceId: changes.selectedService._id,
          date: this.formatDate(changes.selectedDate),
        };
        this.store.dispatch(
          loadBarberAvailability({ barberAvailability: this.formObj })
        );
        this.times$ = this.store.select(selectAvailability);
      }
    });

    const initialDate = new Date();
    this.currentYear = initialDate.getFullYear();
    this.currentMonth = initialDate.getMonth();
    this.generateCalendar();
  }

  getStarType(index: number, rating: number): 'full' | 'half' | 'empty' {
    if (rating >= index + 1) {
      return 'full';
    } else if (rating > index && rating < index + 1) {
      return 'half';
    } else {
      return 'empty';
    }
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  generateCalendar(): void {
    this.calendarDays = [];
    const today = new Date();
    // Obținem prima zi a lunii curente și numărul de zile
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
    const startDay = firstDayOfMonth.getDay();
    const daysInMonth = new Date(
      this.currentYear,
      this.currentMonth + 1,
      0
    ).getDate();

    // Adăugăm spații pentru zilele din luna anterioară
    for (let i = 0; i < startDay; i++) {
      this.calendarDays.push({
        date: 0,
        isCurrentMonth: false,
        isPast: false,
        isToday: false,
      });
    }

    // Populăm zilele lunii curente
    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(this.currentYear, this.currentMonth, i);
      const isPast =
        dateObj <
        new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isToday =
        dateObj.getFullYear() === today.getFullYear() &&
        dateObj.getMonth() === today.getMonth() &&
        dateObj.getDate() === today.getDate();

      this.calendarDays.push({
        date: i,
        isCurrentMonth: true,
        isPast: isPast,
        isToday: isToday,
      });
    }
  }

  onDaySelected(day: {
    date: number;
    isCurrentMonth: boolean;
    isPast?: boolean;
  }): void {
    if (!day.isCurrentMonth || day.date === 0 || day.isPast) {
      return; // Nu permite selecția zilelor din trecut
    }
    const selectedDate = new Date(
      this.currentYear,
      this.currentMonth,
      day.date
    );
    this.appointmentForm.get('selectedDate')?.setValue(selectedDate);
  }

  isSelectedDay(day: { date: number; isCurrentMonth: boolean }): boolean {
    // const selectedDate = this.appointmentForm.get('selectedDate')?.value;
    const selectedDate = new Date(
      this.appointmentForm.get('selectedDate')?.value
    );

    if (!selectedDate || !day.isCurrentMonth || day.date === 0) {
      return false;
    }

    return (
      selectedDate.getFullYear() === this.currentYear &&
      selectedDate.getMonth() === this.currentMonth &&
      selectedDate.getDate() === day.date
    );
  }

  prevMonth(): void {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.generateCalendar();
  }

  get selectedService() {
    return this.appointmentForm.get('selectedService');
  }

  combineDateAndTimeLocal(date: Date, time: string): string {
    const [hours, minutes] = time.split(':').map(Number);

    const year = date.getFullYear();
    const month = date.getMonth(); // 0-based
    const day = date.getDate();

    const localDate = new Date(year, month, day, hours, minutes, 0);

    return localDate.toISOString(); // "YYYY-MM-DDTHH:mm:ss"
  }

  makeAppointment() {
    const date = this.appointmentForm.get('selectedDate')?.value;
    const time = this.appointmentForm.get('selectedTime')?.value;
    const dateTime = this.combineDateAndTimeLocal(date, time);

    console.log(this.appointmentForm.value);

    let appointment = {
      user: this.currentUser,
      barber: this.appointmentForm.get('selectedBarber')?.value._id,
      service: this.appointmentForm.get('selectedService')?.value._id,
      clientPhone: this.appointmentForm.get('phone')?.value,
      clientName: this.appointmentForm.get('name')?.value,
      clientEmail: this.appointmentForm.get('email')?.value,
      dateTime: dateTime,
    };
    this.store.dispatch(createAppointment({ appointment }));
  }
}
