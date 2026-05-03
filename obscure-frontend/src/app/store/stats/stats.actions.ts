// src/app/store/stats.actions.ts
import { createAction, props } from '@ngrx/store';

export const loadRevenueStats = createAction(
  '[Stats] Load Revenue Stats',
  props<{ barberId: string, granularity: string }>()
);

export const loadRevenueStatsSuccess = createAction(
  '[Stats] Load Revenue Stats Success',
  props<{ revenueStats: any[] }>()
);

// APPOINTMENTS
export const loadAppointmentsStats = createAction(
  '[Stats] Load Appointments Stats',
  props<{ barberId: string, granularity: string }>()
);

export const loadAppointmentsStatsSuccess = createAction(
  '[Stats] Load Appointments Stats Success',
  props<{ appointmentsStats: any[] }>()
);


// Service distribution
export const loadServiceDistributionStats = createAction(
  '[Stats] Load Service Distribution Stats',
  props<{ barberId: string, granularity: string }>()
)
export const loadServiceDistributionStatsSuccess = createAction(
  '[Stats] Load Service Distribution Stats Success',
  props<{ serviceDistributionStats: any[] }>()
);
export const loadServiceDistributionStatsFailure = createAction(
  '[Stats] Load Service Distribution Stats Failure',
  props<{ error: any }>()
);


// COMMON ERROR
export const loadStatsFailure = createAction(
  '[Stats] Load Stats Failure',
  props<{ error: any }>()
);
