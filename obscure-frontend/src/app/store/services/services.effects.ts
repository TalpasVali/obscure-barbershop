import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as ServicesActions from './services.actions';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { merge, of } from 'rxjs';
import { ServicesService } from '../../services/services/services.service';

@Injectable()
export class ServicesEffects {
  constructor(
    private actions$: Actions,
    private servicesService: ServicesService
  ) {}

  // LOAD
  loadServices$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ServicesActions.loadServices),
      mergeMap(() =>
        this.servicesService.getServices().pipe(
          map((services) => ServicesActions.loadServicesSuccess({ services })),
          catchError((error) =>
            of(ServicesActions.loadServicesFailure({ error }))
          )
        )
      )
    )
  );

  // Get by id
  getServiceById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ServicesActions.getServiceById),
      mergeMap(({ serviceId }) =>
        this.servicesService.getServiceById(serviceId).pipe(
          map((service) => ServicesActions.getServiceByIdSuccess({ service })),
          catchError((error) =>
            of(ServicesActions.getServiceByIdFailure({ error }))
          )
        )
      )
    )
  );

  // CREATE
    createService$ = createEffect(() =>
      this.actions$.pipe(
        ofType(ServicesActions.createService),
        mergeMap(({ service }) =>
          this.servicesService.createService(service).pipe(
            map(service => ServicesActions.createServiceSuccess({ service })),
            catchError(error => of(ServicesActions.createServiceFailure({ error })))
          )
        )
      )
    );

  // UPDATE
    updateService$ = createEffect(() =>
      this.actions$.pipe(
        ofType(ServicesActions.updateService),
        mergeMap(({ serviceId, service }) =>
          this.servicesService.updateService(serviceId, service).pipe(
            map(service => ServicesActions.updateServiceSuccess({ service })),
            catchError(error => of(ServicesActions.updateServiceFailure({ error })))
          )
        )
      )
    );

  // DELETE
    deleteService$ = createEffect(() =>
      this.actions$.pipe(
        ofType(ServicesActions.deleteService),
        mergeMap(({ serviceId }) =>
          this.servicesService.deleteService(serviceId).pipe(
            map(() => ServicesActions.deleteServiceSuccess({ serviceId })),
            catchError(error => of(ServicesActions.deleteServiceFailure({ error })))
          )
        )
      )
    );
}
