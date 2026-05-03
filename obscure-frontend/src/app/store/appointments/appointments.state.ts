export interface Appointment {
    _id?: string;
    clientPhone: string;
    clientEmail: string;
    barber: string; 
    clientName: string;
    dateTime: string;  
    service: string;
    user: any;
    price?: number;
    active?: boolean;
  }
  
  export interface AppointmentsState {
    upcomingAppointments: Appointment[];
    appointments: Appointment[];
    loading: boolean;
    error: any | null;
  }
  
  export const initialAppointmentsState: AppointmentsState = {
    upcomingAppointments: [],
    appointments: [],
    loading: false,
    error: null
  };
  