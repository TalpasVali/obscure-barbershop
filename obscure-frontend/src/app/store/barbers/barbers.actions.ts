import { createAction, props } from '@ngrx/store';
import { Availability, Barber, BarberAvailability } from './barbers.state';

export const loadBarbers = createAction('[Barbers] Load Barbers');
export const loadBarbersSuccess = createAction(
  '[Barbers] Load Success',
  props<{ barbers: Barber[] }>()
);
export const loadBarbersFailure = createAction(
  '[Barbers] Load Failure',
  props<{ error: any }>()
);

// Availability

export const loadBarberAvailability = createAction(
  '[Barbers] Load Barber Availability', 
  props<{ barberAvailability: BarberAvailability }>());

export const loadBarberAvailabilitySuccess = createAction(
  '[Barbers] Load Barber Availability Success',
  props<{ availability: string[] }>()
);

export const loadBarberAvailabilityFailure = createAction(
  '[Barbers] Load Barber Availability Failure',
  props<{ error: any }>()
)


// Update barber account

export const updateBarber = createAction(
  '[Barber] Update Barber',
  props<{ id: string; barber: any }>()
);

export const updateBarberSuccess = createAction(
  '[Barber] Update Barber Success',
  props<{ barber: any }>()
);

export const updateBarberFailure = createAction(
  '[Barber] Update Barber Failure',
  props<{ error: any }>()
);


// Add barber account
export const addBarber = createAction(
  '[Barber] Add Barber',
  props<{ barber: any }>()
);

export const addBarberSuccess = createAction(
  '[Barber] Add Barber Success',
  props<{ barber: any }>()
);

export const addBarberFailure = createAction(
  '[Barber] Add Barber Failure',
  props<{ error: any }>()
);


// Delete barber 
export const deleteBarber = createAction(
  '[Barber] Delete Barber',
  props<{ id: string }>()
);

export const deleteBarberSuccess = createAction(
  '[Barber] Delete Barber Success',
  props<{ id: string }>()
);

export const deleteBarberFailure = createAction(
  '[Barber] Delete Barber Failure',
  props<{ error: any }>()
);