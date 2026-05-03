import { createReducer, on } from '@ngrx/store';
import { initialAppointmentsState, AppointmentsState } from './appointments.state';
import * as AppointmentsActions from './appointments.actions';

export const appointmentsReducer = createReducer<AppointmentsState>(
  initialAppointmentsState,

  // Load
  on(AppointmentsActions.loadAppointments, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(AppointmentsActions.loadAppointmentsSuccess, (state, { appointments }) => ({
    ...state,
    loading: false,
    appointments
  })),
  on(AppointmentsActions.loadAppointmentsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

// Get Appointments by userId
on(AppointmentsActions.loadAppointmentsByUserId, (state) => ({
  ...state,
  loading: true,
  error: null
})),
on(AppointmentsActions.loadAppointmentsByUserIdSuccess, (state, { appointments }) => ({
  ...state,
  loading: false,
  appointments
})),
on(AppointmentsActions.loadAppointmentsByUserIdFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error
})),


// Get Appointments by barberId
on(AppointmentsActions.loadAppointmentsByBarberId, (state) => ({
  ...state,
  loading: true,
  error: null
})),
on(AppointmentsActions.loadAppointmentsByBarberIdSuccess, (state, { appointments }) => ({
  ...state,
  loading: false,
  appointments
})),
on(AppointmentsActions.loadAppointmentsByBarberIdFailure, (state, { error }) => ({
  ...state,
  loading: false,
  error
})),


  // Create
  on(AppointmentsActions.createAppointment, (state) => ({
    ...state,
    loading: true
  })),
  on(AppointmentsActions.createAppointmentSuccess, (state, { appointment }) => ({
    ...state,
    loading: false,
    appointments: [...state.appointments, appointment]
  })),
  on(AppointmentsActions.createAppointmentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Cancel
  on(AppointmentsActions.cancelAppointment, (state) => ({
    ...state,
    loading: true
  })),
  on(AppointmentsActions.cancelAppointmentSuccess, (state, { appointmentId }) => ({
    ...state,
    loading: false,
    appointments: state.appointments.filter(a => a._id !== appointmentId)
  })),
  on(AppointmentsActions.cancelAppointmentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Upcoming

  on(AppointmentsActions.loadUpcomingAppointments, state => ({ ...state, loading: true })),
  on(AppointmentsActions.loadUpcomingAppointmentsSuccess, (state, { upcomingAppointments }) => ({
    ...state,
    upcomingAppointments,
    loading: false,
    error: null
  })),
  on(AppointmentsActions.loadUpcomingAppointmentsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
