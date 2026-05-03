import { createAction, props } from '@ngrx/store';
import { Appointment } from './appointments.state';

// Load
export const loadAppointments = createAction('[Appointments] Load');
export const loadAppointmentsSuccess = createAction(
  '[Appointments] Load Success',
  props<{ appointments: Appointment[] }>()
);
export const loadAppointmentsFailure = createAction(
  '[Appointments] Load Failure',
  props<{ error: any }>()
);


// Load Appointment by userId

export const loadAppointmentsByUserId = createAction(
  '[Appointments] Load Appointments By User Id',
  props<{ userId: string }>()
);

export const loadAppointmentsByUserIdSuccess = createAction(
  '[Appointments] Load Appointments By User Id Success',
  props<{ appointments: Appointment[] }>()
);

export const loadAppointmentsByUserIdFailure = createAction(
  '[Appointments] Load Appointments By User Id Failure',
  props<{ error: any }>()
);


// Load Appointments by barberId

export const loadAppointmentsByBarberId = createAction(
  '[Appointments] Load Appointments By Barber Id',
  props<{ barberId: string }>()
);

export const loadAppointmentsByBarberIdSuccess = createAction(
  '[Appointments] Load Appointments By Barber Id Success',
  props<{ appointments: Appointment[] }>()
);

export const loadAppointmentsByBarberIdFailure = createAction(
  '[Appointments] Load Appointments By Barber Id Failure',
  props<{ error: any }>()
);


// Create
export const createAppointment = createAction(
  '[Appointments] Create',
  props<{appointment: Appointment}>()
);
export const createAppointmentSuccess = createAction(
  '[Appointments] Create Success',
  props<{ appointment: Appointment }>()
);
export const createAppointmentFailure = createAction(
  '[Appointments] Create Failure',
  props<{ error: any }>()
);

// Cancel
export const cancelAppointment = createAction(
  '[Appointments] Cancel',
  props<{ appointmentId: string; barberId: string }>()
);
export const cancelAppointmentSuccess = createAction(
  '[Appointments] Cancel Success',
  props<{ appointmentId: string }>()
);
export const cancelAppointmentFailure = createAction(
  '[Appointments] Cancel Failure',
  props<{ error: any }>()
);

// Upcoming

export const loadUpcomingAppointments = createAction(
  '[Appointments] Load Upcoming Appointments',
  props<{ barberId: string }>()
);

export const loadUpcomingAppointmentsSuccess = createAction(
  '[Appointments] Load Upcoming Appointments Success',
  props<{ upcomingAppointments: Appointment[] }>()
);

export const loadUpcomingAppointmentsFailure = createAction(
  '[Appointments] Load Upcoming Appointments Failure',
  props<{ error: any }>()
);
