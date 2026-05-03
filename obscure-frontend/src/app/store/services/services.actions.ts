import { createAction, props } from '@ngrx/store';
import { Service } from './services.state';


// LOAD
export const loadServices = createAction('[Services] Load Services');

export const loadServicesSuccess = createAction(
  '[Services] Load Services Success',
  props<{ services: Service[] }>()
);

export const loadServicesFailure = createAction(
  '[Services] Load Services Failure',
  props<{ error: any }>()
);

// Get by id
export const getServiceById = createAction(
  '[Services] Get Service By Id',
  props<{ serviceId: string }>()
);

export const getServiceByIdSuccess = createAction(
  '[Services] Get Service By Id Success',
  props<{ service: Service }>()
);

export const getServiceByIdFailure = createAction(
  '[Services] Get Service By Id Failure',
  props<{ error: any }>()
);

// CREATE
export const createService = createAction(
  '[Services] Create Service',
  props<{ service: Service }>()
);

export const createServiceSuccess = createAction(
  '[Services] Create Service Success',
  props<{ service: Service }>()
);

export const createServiceFailure = createAction(
  '[Services] Create Service Failure',
  props<{ error: any }>()
);

// UPDATE
export const updateService = createAction(
  '[Services] Update Service',
  props<{ serviceId: string; service: Service }>()
);

export const updateServiceSuccess = createAction(
  '[Services] Update Service Success',
  props<{ service: Service }>()
);

export const updateServiceFailure = createAction(
  '[Services] Update Service Failure',
  props<{ error: any }>()
);

// DELETE
export const deleteService = createAction(
  '[Services] Delete Service',
  props<{ serviceId: string }>()
);

export const deleteServiceSuccess = createAction(
  '[Services] Delete Service Success',
  props<{ serviceId: string }>()
);

export const deleteServiceFailure = createAction(
  '[Services] Delete Service Failure',
  props<{ error: any }>()
);
