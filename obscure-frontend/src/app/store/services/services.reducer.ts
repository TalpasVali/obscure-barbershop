import { createReducer, on } from '@ngrx/store';
import { initialServicesState, ServicesState } from './services.state';
import * as ServicesActions from './services.actions';

export const servicesReducer = createReducer<ServicesState>(
  initialServicesState,

  // LOAD
  on(ServicesActions.loadServices, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ServicesActions.loadServicesSuccess, (state, { services }) => ({
    ...state,
    loading: false,
    services
  })),
  on(ServicesActions.loadServicesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // Get by id
  on(ServicesActions.getServiceById, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ServicesActions.getServiceByIdSuccess, (state, { service }) => ({
    ...state,
    loading: false,
    service
  })),
  on(ServicesActions.getServiceByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // CREATE
  on(ServicesActions.createService, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ServicesActions.createServiceSuccess, (state, { service }) => ({
    ...state,
    loading: false,
    services: [...state.services, service]
  })),
  on(ServicesActions.createServiceFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // UPDATE
  on(ServicesActions.updateService, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ServicesActions.updateServiceSuccess, (state, { service }) => ({
    ...state,
    loading: false,
    services: state.services.map(s =>
      s._id === service._id ? service : s
    )
  })),
  on(ServicesActions.updateServiceFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  // DELETE
  on(ServicesActions.deleteService, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ServicesActions.deleteServiceSuccess, (state, { serviceId }) => ({
    ...state,
    loading: false,
    services: state.services.filter(s => s._id !== serviceId)
  })),
  on(ServicesActions.deleteServiceFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
