export interface Service {
    _id: string;
    name: string;
    duration: number;
    price: number;
    type: string;
  }
  
  /** Starea feature-ului Services */
  export interface ServicesState {
    services: Service[];
    service: Service;
    loading: boolean;
    error: any | null;
  }
  
  /** Valori inițiale */
  export const initialServicesState: ServicesState = {
    services: [],
    service: {} as Service,
    loading: false,
    error: null
  };
  