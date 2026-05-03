import { createReducer, on } from '@ngrx/store';
import * as AdminStatisticsActions from './admin-statistics.actions';
import { AdminStatisticsState } from './admin-statistics.state';

export const initialState: AdminStatisticsState = {
  revenue: null,
  loading: false,
  error: null,

  // --- evolution properties ---
  series: {},
  evolutionLoading: false,
  evolutionError: null,

  // --- heatmap properties ---
  heatmap: null,
  heatmapLoading: false,
  heatmapError: null,

  // --- barbers performance properties ---
  barberPerformances: [],
  barberPerformanceLoading: false,
  barberPerformanceError: null,

  // --- client stats ---
  clientStats: null,
  loadingClients: false,
  errorClients: null,

  // --- top services ---
  servicePopularity: null,
};

export const adminStatisticsReducer = createReducer(
  initialState,
  on(AdminStatisticsActions.loadRevenue, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AdminStatisticsActions.loadRevenueSuccess, (state, { revenue }) => ({
    ...state,
    revenue,
    loading: false,
  })),
  on(AdminStatisticsActions.loadRevenueFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // --- evolution handlers ---
  on(
    AdminStatisticsActions.loadEvolution,
    (state, { period, startDate, endDate }) => ({
      ...state,
      evolutionLoading: true,
      evolutionError: null,
      period,
      startDate,
      endDate,
    })
  ),
  on(AdminStatisticsActions.loadEvolutionSuccess, (state, { series }) => ({
    ...state,
    series,
    evolutionLoading: false,
  })),
  on(AdminStatisticsActions.loadEvolutionFailure, (state, { error }) => ({
    ...state,
    evolutionLoading: false,
    evolutionError: error,
  })),

  // Heatmap
  on(AdminStatisticsActions.loadHeatmap, (state) => ({
    ...state,
    heatmapLoading: true,
    heatmapError: null,
  })),
  on(AdminStatisticsActions.loadHeatmapSuccess, (state, { heatmap }) => ({
    ...state,
    heatmapLoading: false,
    heatmap,
  })),
  on(AdminStatisticsActions.loadHeatmapFailure, (state, { error }) => ({
    ...state,
    heatmapLoading: false,
    heatmapError: error,
  })),

  // Barbers Performance
  on(AdminStatisticsActions.loadBarberPerformances, (state, p) => ({
    ...state,
    loadingBarbers: true,
    errorBarbers: null,
    period: p.period,
    startDate: p.startDate,
    endDate: p.endDate,
  })),
  on(
    AdminStatisticsActions.loadBarberPerformancesSuccess,
    (state, { performances }) => ({
      ...state,
      loadingBarbers: false,
      barberPerformances: performances,
    })
  ),
  on(
    AdminStatisticsActions.loadBarberPerformancesFailure,
    (state, { error }) => ({
      ...state,
      loadingBarbers: false,
      errorBarbers: error,
    })
  ),

  // Client Statistics
  on(AdminStatisticsActions.loadClientStats, (state) => ({
    ...state,
    loadingClients: true,
    errorClients: null,
  })),
  on(AdminStatisticsActions.loadClientStatsSuccess, (state, { clientStats }) => ({
    ...state,
    loadingClients: false,
    clientStats,
  })),
  on(AdminStatisticsActions.loadClientStatsFailure, (state, { error }) => ({
    ...state,
    loadingClients: false,
    errorClients: error,
  })),

  // Top Services
  on(AdminStatisticsActions.loadServicesPopularity, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(AdminStatisticsActions.loadServicesPopularitySuccess, (state, { servicePopularity }) => ({
    ...state,
    loading: false,
    servicePopularity
  })),
  on(AdminStatisticsActions.loadServicesPopularityFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
