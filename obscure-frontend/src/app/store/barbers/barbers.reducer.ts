import { createReducer, on } from '@ngrx/store';
import { BarbersState, initialBarbersState } from './barbers.state';
import * as BarbersActions from './barbers.actions';

export const barbersReducer = createReducer(
  initialBarbersState,
  on(BarbersActions.loadBarbers, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(BarbersActions.loadBarbersSuccess, (state, { barbers }) => ({
    ...state,
    loading: false,
    barbers
  })),
  on(BarbersActions.loadBarbersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),


  

  on(BarbersActions.loadBarberAvailability, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(BarbersActions.loadBarberAvailabilitySuccess, (state, { availability }) => ({
    ...state,
    loading: false,
    availability
  })),
  on(BarbersActions.loadBarberAvailabilityFailure, (state, { error }) => ({
    ...state,
    loading: false,    
    error
  })),



  // Update barber account
  on(BarbersActions.updateBarber, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(BarbersActions.updateBarberSuccess, (state, { barber }) => ({
    ...state,
    barber,
    loading: false
  })),
  on(BarbersActions.updateBarberFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))

);
