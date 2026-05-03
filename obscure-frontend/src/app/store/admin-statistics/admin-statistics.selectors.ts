// src/app/store/revenue/revenue.selectors.ts
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AdminStatisticsState } from './admin-statistics.state';

// 1. Feature selector
export const selectAdminStatisticsFeature =
  createFeatureSelector<AdminStatisticsState>('adminStatistics');

// 2. Revenue
export const selectRevenueData = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.revenue
);

export const selectRevenueLoading = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.loading
);

export const selectRevenueError = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.error
);

// 3. Evolution series
export const selectEvolutionSeries = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.series
);

export const selectEvolutionLoading = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.evolutionLoading
);

export const selectEvolutionError = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.evolutionError
);

// 4. Heatmap
export const selectHeatmap = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.heatmap
);
export const selectHeatmapLoading = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.heatmapLoading
);
export const selectHeatmapError = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.heatmapError
);

// 5. Barbers performance
export const selectBarberPerformancesData = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.barberPerformances
);
export const selectBarberPerformancesLoading = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.barberPerformanceLoading
);
export const selectBarberPerformancesError = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.barberPerformanceError
);

// 6. Client statistics
export const selectClientStatsData = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.clientStats
);
export const selectClientStatsLoading = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.loadingClients
);
export const selectClientStatsError = createSelector(
  selectAdminStatisticsFeature,
  (state) => state.errorClients
);

// 7. Service popularity
export const selectServicesPopularityData = createSelector(
    selectAdminStatisticsFeature,
    state => state.servicePopularity
  );
