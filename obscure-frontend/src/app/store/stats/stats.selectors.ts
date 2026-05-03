// src/app/store/stats.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StatsState } from './stats.reducer';

export const selectStatsState = createFeatureSelector<StatsState>('stats');

export const selectRevenueStats = createSelector(
  selectStatsState,
  (state) => state.revenueStats
);

export const selectAppointmentsStats = createSelector(
  selectStatsState,
  (state) => state.appointmentsStats
);

export const selectStatsLoading = createSelector(
  selectStatsState,
  state => state.loading
);

export const selectStatsError = createSelector(
  selectStatsState,
  state => state.error
);

export const selectServiceDistributionStats = createSelector(
  selectStatsState,
  (state) => state.serviceDistributionStats
);
