import { createAction, props } from '@ngrx/store';
import {
  BarberPerformance,
  ClientStats,
  EvolutionSeries,
  Heatmap,
  RevenueStats,
  ServicePopularity,
} from './admin-statistics.state';

// Revenue Statistics Actions
export const loadRevenue = createAction(
  '[Revenue] Load Revenue',
  props<{ period: string; startDate?: string; endDate?: string }>()
);

export const loadRevenueSuccess = createAction(
  '[Revenue] Load Revenue Success',
  props<{ revenue: RevenueStats }>()
);

export const loadRevenueFailure = createAction(
  '[Revenue] Load Revenue Failure',
  props<{ error: string }>()
);

// --- Evolution Actions ---
export const loadEvolution = createAction(
  '[Evolution] Load Evolution',
  props<{ period: string; startDate?: string; endDate?: string }>()
);
export const loadEvolutionSuccess = createAction(
  '[Evolution] Load Evolution Success',
  props<{ series: EvolutionSeries }>()
);
export const loadEvolutionFailure = createAction(
  '[Evolution] Load Evolution Failure',
  props<{ error: string }>()
);

// Heatmap Actions
export const loadHeatmap = createAction(
  '[Statistics] Load Weekly Client Heatmap'
);
export const loadHeatmapSuccess = createAction(
  '[Statistics] Load Weekly Client Heatmap Success',
  props<{ heatmap: Heatmap }>()
);
export const loadHeatmapFailure = createAction(
  '[Statistics] Load Weekly Client Heatmap Failure',
  props<{ error: string }>()
);

// Barbers Performance Actions
export const loadBarberPerformances = createAction(
  '[Stats] Load Barber Performances',
  props<{ period: string; startDate?: string; endDate?: string }>()
);
export const loadBarberPerformancesSuccess = createAction(
  '[Stats] Load Barber Performances Success',
  props<{ performances: BarberPerformance[] }>()
);
export const loadBarberPerformancesFailure = createAction(
  '[Stats] Load Barber Performances Failure',
  props<{ error: string }>()
);

// Clients Statistics Actions
export const loadClientStats        = createAction('[Stats] Load Client Stats');
export const loadClientStatsSuccess = createAction(
  '[Stats] Load Client Stats Success',
  props<{ clientStats: ClientStats }>()
);
export const loadClientStatsFailure = createAction(
  '[Stats] Load Client Stats Failure',
  props<{ error: string }>()
);

// Top Services Actions
export const loadServicesPopularity = createAction(
    '[Services Popularity] Load Services Popularity'
  );
  
  export const loadServicesPopularitySuccess = createAction(
    '[Services Popularity] Load Services Popularity Success',
    props<{ servicePopularity: ServicePopularity[] }>()
  );
  
  export const loadServicesPopularityFailure = createAction(
    '[Services Popularity] Load Services Popularity Failure',
    props<{ error: any }>()
  );