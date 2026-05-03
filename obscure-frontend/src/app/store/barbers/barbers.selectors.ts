import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Barber, BarbersState } from './barbers.state';

export const selectBarbersState = createFeatureSelector<BarbersState>('barbers');

export const selectAllBarbers = createSelector(
  selectBarbersState,
  (state) => state.barbers
);

export const selectBarbersLoading = createSelector(
  selectBarbersState,
  (state) => state.loading
);

export const selectBarberById = createSelector(
  selectAllBarbers, // un selector care returnează toți frizerii
  (barbers: Barber[], props: { _id: string }) => {
    return barbers.find(b => b._id === props._id);
  }
);


// Availability
export const selectAvailability = createSelector(
  selectBarbersState,
  (state) => state.availability
);
