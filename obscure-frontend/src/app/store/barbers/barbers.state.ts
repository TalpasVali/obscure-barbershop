import { TopService } from "../../components/interface/topService..interface";

export interface Barber {
  _id: string;
  email: string;
  name: string;
  role: string;
  appointmentsCount: number;
  phone: string;
  imageUrl: string;
  reviewCount: number;
  averageRating: number;
  description: string;
  managementRole: string;
  topServices: TopService[];
}

export interface BarbersState {
  barbers: Barber[];
  availability: string[];
  loading: boolean;
  error: any | null;
}

export const initialBarbersState: BarbersState = {
  barbers: [],
  availability: [],
  loading: false,
  error: null
};

export interface BarberAvailability {
  barberId: string;
  date: string;
  serviceId: string;
}

export interface Availability {
  availabilitySlots: string[];
}


