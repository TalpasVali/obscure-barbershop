export interface RevenueStats {
  start: string; // ISO date
  end: string; // ISO date
  totalRevenue: number;
  revenueChangePct: number | null;
  totalAppointments: number;
  appointmentsChangePct: number | null;
  clientCount: number;
  clientsChangePct: number | null;
  avgRevenuePerAppointment: number;
  avgRevenueChangePct: number | null;
}

export interface EvolutionSeries {
  [key: string]: number; // "HH:00" sau "YYYY-MM-DD" → valoare
}

export interface Heatmap {
  dateLabels: string[];
  hourLabels: string[];
  data: number[][];
}

export interface BarberPerformance {
  barberId: string;
  barberName: string;
  totalRevenue: number;
  appointmentsCount: number;
  totalOccupiedMins: number;
  occupiedPercentage: number;
  freePercentage: number;
}

export interface ClientStats {
  totalClients: number;
  newClients: number;
  returningClients: number;
  percentNewClients: number; // 0–100
  percentReturningClients: number; // 0–100
  returningClientsChangePct: number; // +/–% față de luna precedentă
}

export interface ServicePopularity {
  serviceId: string;
  serviceName: string;
  count: number;
  revenue: number;
  revenuePct: number;
}

export interface AdminStatisticsState {
  revenue: RevenueStats | null;
  loading: boolean;
  error: string | null;

  // Evolution Series
  series: EvolutionSeries;
  evolutionLoading: boolean;
  evolutionError: string | null;

  // Heatmap
  heatmap: Heatmap | null;
  heatmapLoading: boolean;
  heatmapError: string | null;

  // Barbers Performance
  barberPerformances: BarberPerformance[];
  barberPerformanceLoading: boolean;
  barberPerformanceError: string | null;

  // Client Statistics
  clientStats: ClientStats | null;
  loadingClients: boolean;
  errorClients: string | null;

  // Service Popularity
  servicePopularity: ServicePopularity[] | null;
}
