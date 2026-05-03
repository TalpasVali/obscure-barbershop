import { createReducer, on } from '@ngrx/store';
import * as StatsActions from './stats.actions';

export interface StatsState {
  revenueStats: any[];
  appointmentsStats: any[];
  serviceDistributionStats: any[];
  loading: boolean;
  error: any;
}

export const initialState: StatsState = {
  revenueStats: [],
  appointmentsStats: [],
  serviceDistributionStats: [],
  loading: false,
  error: null
};

export const statsReducer = createReducer(
  initialState,

  // Revenue
  on(StatsActions.loadRevenueStats, state => ({ ...state, loading: true })),
  on(StatsActions.loadRevenueStatsSuccess, (state, { revenueStats }) => ({
    ...state,
    loading: false,
    revenueStats,
    error: null
  })),

  // Appointments
  on(StatsActions.loadAppointmentsStats, state => ({ ...state, loading: true })),
  on(StatsActions.loadAppointmentsStatsSuccess, (state, { appointmentsStats }) => ({
    ...state,
    loading: false,
    appointmentsStats,
    error: null
  })),

  // Error
  on(StatsActions.loadStatsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
