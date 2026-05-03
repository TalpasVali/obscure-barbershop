import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { mergeMap, map, catchError, of } from "rxjs";
import { StatsService } from "../../services/stats/stats.service";
import * as StatsActions from './stats.actions';
import { BarbersService } from "../../services/barbers/barbers.service";


@Injectable()
export class StatsEffects {
  constructor(
    private actions$: Actions,
    private statsService: StatsService,
    private barbersService: BarbersService
  ) {}

  loadRevenueStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StatsActions.loadRevenueStats),
      mergeMap(action =>
        this.statsService.getRevenueStats(action.barberId, action.granularity).pipe(
          map(data => StatsActions.loadRevenueStatsSuccess({ revenueStats: data })),
          catchError(error => of(StatsActions.loadStatsFailure({ error })))
        )
      )
    )
  );

  loadAppointmentsStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StatsActions.loadAppointmentsStats),
      mergeMap(action =>
        this.statsService.getAppointmentsStats(action.barberId, action.granularity).pipe(
          map(data => StatsActions.loadAppointmentsStatsSuccess({ appointmentsStats: data })),
          catchError(error => of(StatsActions.loadStatsFailure({ error })))
        )
      )
    )
  );

  loadServiceDistributionStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StatsActions.loadServiceDistributionStats),
      mergeMap(action =>
        this.barbersService.getServiceDistributionStats(action.barberId, action.granularity).pipe(
          map(data => StatsActions.loadServiceDistributionStatsSuccess({ serviceDistributionStats: data })),
          catchError(error => of(StatsActions.loadStatsFailure({ error })))
        )
      )
    )
  );
}
