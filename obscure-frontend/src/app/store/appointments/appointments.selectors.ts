import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppointmentsState } from './appointments.state';
import { selectAllBarbers } from '../barbers/barbers.selectors';
import { selectAllServices } from '../services/services.selectors';

export const selectAppointmentsState = createFeatureSelector<AppointmentsState>('appointments');

export const selectAllAppointments = createSelector(
  selectAppointmentsState,
  (state) => state.appointments
);

export const selectAppointmentsLoading = createSelector(
  selectAppointmentsState,
  (state) => state.loading
);

export const selectAppointmentsError = createSelector(
  selectAppointmentsState,
  (state) => state.error
);

export const selectAppointmentDetails = createSelector(
  selectAllAppointments,
  selectAllBarbers,
  selectAllServices,
  (appointments, barbers, services) => {
    if (!appointments) {
      return [];
    }
    return appointments.map(appointment => ({
      ...appointment,
      barber: barbers.find(b => b._id === appointment.barber),
      service: services.find(s => s._id === appointment.service)
    }));
  }
);


export const selectUpcomingAppointments = createSelector(
  selectAppointmentsState,
  (state) => state.upcomingAppointments
);

export const selectUpcomingAppointmentsLoading = createSelector(
  selectAppointmentsState,
  (state) => state.loading
);

export const selectUpcomingAppointmentsError = createSelector(
  selectAppointmentsState,
  (state) => state.error
);
