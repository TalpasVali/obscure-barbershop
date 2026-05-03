import { Barber } from "../barbers/barbers.state";
import { Service } from "../services/services.state";

export interface AuthState {
    isLoggedIn: boolean,
    users: any,
    currentUser: User | null,
    token: string | null,
    error: any
}

export const initialAuthState: AuthState = {
    isLoggedIn: false,
    currentUser: null,
    users: null,
    token: null,
    error: null
}

export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  phone: number;
  role: string;
  preferences: {
    favoriteServices: {
      count: number;
      service: string;
    };
    preferredBarber: {
      count: number;
      barber: string;
    };
      
    preferredTimeSlots: {
      popularInterval: string;
      popularHours: string;
    };
    totalAppointments: number;
    averageRating: number;
  }
}