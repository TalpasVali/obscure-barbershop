import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Appointment } from '../../../store/appointments/appointments.state';
import { selectAllAppointments } from '../../../store/appointments/appointments.selectors';
import { selectUser } from '../../../store/auth/auth.selector';
import { loadAppointmentsByBarberId } from '../../../store/appointments/appointments.actions';
import { selectAllServices } from '../../../store/services/services.selectors';
import { loadServices } from '../../../store/services/services.actions';
import { Service } from '../../../store/services/services.state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {
  appointments$!: Observable<Appointment[]>;

  // Zilele săptămânii afișate
  weekDays: Date[] = [];

  // Orele afișate (ex: 9:00-17:00)
  hours = Array.from({ length: 9 }, (_, i) => i + 9); // [9,10,...,17]

  // Data de start a săptămânii curente
  currentWeekStart!: Date;

  // Mapare serviceID -> culoare (poți extinde lista după necesitate)
  serviceColors: { [key: string]: string } = {
    'Essentials': '#58615d',
    'Signature': 'black',
    'Connoisseur': 'gold'
  };

  servicesMapping: { [key: string]: Service } = {};

  constructor(private store: Store<{ appointments: Appointment[] }>) {}

  ngOnInit(): void {
    this.store.select(selectUser).subscribe(user => {
      if (user) {
        this.store.dispatch(loadAppointmentsByBarberId({ barberId: user._id }));
        this.appointments$ = this.store.select(selectAllAppointments);
      }
    });

    this.store.dispatch(loadServices());
    // Construim maparea serviciilor
    this.store.select(selectAllServices).subscribe((services: Service[]) => {
      this.servicesMapping = {};
      services.forEach(service => {
        this.servicesMapping[service._id] = service;
      });
    });
    // Setăm startul săptămânii (ex: luni curentă)
    this.currentWeekStart = this.getMonday(new Date());
    this.generateWeekDays();
  }


  isToday(day: Date): boolean {
    const today = new Date();
    return day.getFullYear() === today.getFullYear() &&
           day.getMonth() === today.getMonth() &&
           day.getDate() === today.getDate();
  }


  /**
   * Returnează data de luni a săptămânii în care se află data primită.
   */
  getMonday(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay(); // duminică = 0, luni = 1, etc.
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  /**
   * Generează array-ul cu cele 7 zile ale săptămânii, începând de la currentWeekStart.
   */
  generateWeekDays() {
    this.weekDays = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(this.currentWeekStart);
      day.setDate(this.currentWeekStart.getDate() + i);
      this.weekDays.push(day);
    }
  }

  /**
   * Afișează săptămâna anterioară. 
   */
  prevWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() - 7);
    this.generateWeekDays();
  }

  /**
   * Afișează săptămâna următoare.
   */
  nextWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() + 7);
    this.generateWeekDays();
  }

  /**
   * Filtrează programările care se potrivesc cu slotul orar (day + hour).
   */
  getAppointmentsForSlot(
    appointments: Appointment[],
    day: Date,
    hour: number
  ): Appointment[] {
    return appointments.filter(appt => {
      const apptDate = new Date(appt.dateTime);
      const startHour = apptDate.getHours();
      const sameDay =
        apptDate.getFullYear() === day.getFullYear() &&
        apptDate.getMonth() === day.getMonth() &&
        apptDate.getDate() === day.getDate();
      return sameDay && startHour === hour;
    });
  }
  

  /**
   * Returnează culoarea pentru programare, pe baza serviceID.
   */
  getAppointmentColor(appointment: Appointment) {
    return this.serviceColors[this.servicesMapping[appointment.service]?.type];
  }

  /**
   * Returnează înălțimea pentru programare, calculată pe baza duratei (presupunem că durata e în minute).
   * Exemplu: 1 minut = 1px; ajustează după nevoie.
   */
  getAppointmentHeight(appointment: Appointment) {
    const durationInMinutes =  this.servicesMapping[appointment.service]?.duration;
    
    const unitHeight = 1; // 1 minut = 1px
    return `${durationInMinutes * unitHeight}px`;
  }


  /**
 * Returnează un obiect de stil pentru poziționarea programării în interiorul celulei.
 * slotHour: ora de referință a celulei (ex: 10 pentru un slot de 10:00-11:00)
 */
getAppointmentStyle(appointment: Appointment, slotHour: number): { [key: string]: string } {
  const apptDate = new Date(appointment.dateTime);
  const unitHeight = 100/60;

  // Obținem minutele de start ale programării
  const startMinutes = apptDate.getMinutes();
  // Calculăm top offset-ul în pixeli. Dacă presupunem că 60 de minute corespund cu înălțimea totală a celulei (ex: 60px),
  // atunci offset-ul este egal cu numărul de minute.
  const top = startMinutes * unitHeight; // sau un factor multiplicativ dacă dorești un slot mai mare
  // Obținem durata în minute din appointment sau din serviciu asociat
  const durationInMinutes = this.servicesMapping[appointment.service]?.duration;
  return {
    top: `${top}px`,
    height: `${durationInMinutes * unitHeight}px`,
    backgroundColor: this.getAppointmentColor(appointment),
    fontSize: `${durationInMinutes < 15 ? '0.5rem' : '1rem'}`
  };
}

onAppointmentClick(appointment: Appointment) {
  console.log('Click pe programare:', appointment);
}

}
