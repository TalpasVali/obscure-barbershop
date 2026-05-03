import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as BarbersActions from './barbers.actions';
import { mergeMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { BarbersService } from '../../services/barbers/barbers.service';
import { updateBarberFailure } from './barbers.actions';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class BarbersEffects {
  constructor(
    private actions$: Actions,
    private barbersService: BarbersService,
    private snackbar: MatSnackBar
  ) {}

  loadBarbers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.loadBarbers),
      mergeMap(() =>
        this.barbersService.getBarbers().pipe(
          map((response) =>
            BarbersActions.loadBarbersSuccess({ barbers: response })
          ),
          catchError((error) =>
            of(BarbersActions.loadBarbersFailure({ error }))
          )
        )
      )
    )
  );

  loadBarberAvailability$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.loadBarberAvailability),
      mergeMap(({ barberAvailability }) =>
        this.barbersService.getBarbersAvailability(barberAvailability).pipe(
          map((response) =>
            BarbersActions.loadBarberAvailabilitySuccess({
              availability: response,
            })
          ),
          catchError((error) =>
            of(BarbersActions.loadBarberAvailabilityFailure({ error }))
          )
        )
      )
    )
  );

  // Update barber account
  updateBarber$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.updateBarber),
      mergeMap((action) =>
        this.barbersService
          .updateBarberAccount(action.id, action.barber)
          .pipe(
            map((barber) => BarbersActions.updateBarberSuccess({ barber })),
            catchError((error) =>
              of(BarbersActions.updateBarberFailure({ error }))
            )
          )
      )
    )
  );

  updateBarberSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.updateBarberSuccess),
      map(() => BarbersActions.loadBarbers())
    )
  );

  showSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(BarbersActions.updateBarberSuccess),
        tap(() => {
          this.snackbar.open(
            'Profilul a fost actualizat cu succes!',
            'Închide',
            {
              duration: 3000,
              panelClass: ['success-snackbar'],
            }
          );
        })
      ),
    { dispatch: false } // <- important
  );

  // ❌ Snackbar pe eroare
  showError$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(updateBarberFailure),
        tap(({ error }) => {
          this.snackbar.open(
            error?.message || 'A apărut o eroare la actualizare.',
            'Închide',
            { duration: 3000, panelClass: ['error-snackbar'] }
          );
        })
      ),
    { dispatch: false }
  );


  // Add barber account
  addBarber$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.addBarber),
      mergeMap((action) =>
        this.barbersService.addbarber(action.barber).pipe(
          map((barber) => BarbersActions.addBarberSuccess({ barber })),
          catchError((error) => of(BarbersActions.addBarberFailure({ error })))
        )
      )
    )
  );

  addBarberSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.addBarberSuccess),
      map(() => BarbersActions.loadBarbers())
    )
  );


  // Delete barber account
  deleteBarber$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.deleteBarber),
      mergeMap((action) =>
        this.barbersService.deleteBarber(action.id).pipe(
          map(() => BarbersActions.deleteBarberSuccess({ id: action.id })),
          catchError((error) =>
            of(BarbersActions.deleteBarberFailure({ error }))
          )
        )
      )
    )
  );
  deleteBarberSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BarbersActions.deleteBarberSuccess),
      map(() => BarbersActions.loadBarbers())
    )
  );
}
