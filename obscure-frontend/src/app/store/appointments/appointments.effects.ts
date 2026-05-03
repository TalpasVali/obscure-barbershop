import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AppointmentsActions from './appointments.actions';
import { mergeMap, map, catchError, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AppointmentsService } from '../../services/appointments/appointments.service';

@Injectable()
export class AppointmentsEffects {
  private baseUrl = 'http://localhost:5000/api/appointments';

  constructor(private actions$: Actions, private appointmentService: AppointmentsService) {}

  // Load
  loadAppointments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.loadAppointments),
      mergeMap(() =>
        this.appointmentService.getAppointments().pipe(
          map(appointments => AppointmentsActions.loadAppointmentsSuccess({ appointments })),
          catchError(error => of(AppointmentsActions.loadAppointmentsFailure({ error })))
        )
      )
    )
  );

  // Load Appointment by userId

  loadAppointmentsByUserId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.loadAppointmentsByUserId),
      mergeMap(({ userId }) =>
        this.appointmentService.getAppointmentsByUserId(userId).pipe(
          map(appointments => AppointmentsActions.loadAppointmentsByUserIdSuccess({ appointments })),
          catchError(error => of(AppointmentsActions.loadAppointmentsByUserIdFailure({ error })))
        )
      )
    )
  );


  // Get Appointments by barberId
  loadAppointmentsByBarberId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.loadAppointmentsByBarberId),
      mergeMap(({ barberId }) =>
        this.appointmentService.getAppointmentsByBarberId(barberId).pipe(
          map(appointments => AppointmentsActions.loadAppointmentsByBarberIdSuccess({ appointments })),
          catchError(error => of(AppointmentsActions.loadAppointmentsByBarberIdFailure({ error })))
        )
      )
    )
  );


  // Create
  createAppointment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.createAppointment),
      mergeMap(({appointment}) =>
        this.appointmentService.postAppointments(appointment).pipe(
          map(newAppointment => AppointmentsActions.createAppointmentSuccess( {appointment: newAppointment} )),
          catchError(error => of(AppointmentsActions.createAppointmentFailure({ error })))
        )
      )
    )
  );

  // Cancel
  cancelAppointment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.cancelAppointment),
      switchMap(({ appointmentId, barberId }) =>
        this.appointmentService.cancelAppointments(appointmentId, barberId).pipe(
          map(() => AppointmentsActions.cancelAppointmentSuccess({ appointmentId })),
          catchError(error => of(AppointmentsActions.cancelAppointmentFailure({ error })))
        )
      )
    )
  );

  // Upcoming

  loadUpcomingAppointments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AppointmentsActions.loadUpcomingAppointments),
      mergeMap(action =>
        this.appointmentService.getUpcomingAppointments(action.barberId).pipe(
          map(upcomingAppointments =>
            AppointmentsActions.loadUpcomingAppointmentsSuccess({ upcomingAppointments })
          ),
          catchError(error =>
            of(AppointmentsActions.loadUpcomingAppointmentsFailure({ error }))
          )
        )
      )
    )
  );
}
