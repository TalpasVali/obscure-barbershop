import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Service, ServicesState } from './services.state';

export const selectServicesState = createFeatureSelector<ServicesState>('services');

export const selectAllServices = createSelector(
  selectServicesState,
  (state) => state.services
);

export const selectServicesLoading = createSelector(
  selectServicesState,
  (state) => state.loading
);

export const selectServicesError = createSelector(
  selectServicesState,
  (state) => state.error
);



// Get by id
export const selectServiceById = createSelector(
  selectServicesState,
  (state: ServicesState, serviceId: string ) => state.services.find((service: Service) => service._id === serviceId)
);
