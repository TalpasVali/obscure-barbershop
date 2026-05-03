// src/app/store/revenue/revenue.effects.ts
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import * as AdminStatisticsActions from './admin-statistics.actions';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AdminStatisticsService } from '../../services/admin-statistics/admin-statistics.service';

@Injectable()
export class AdminStatisticsEffects {
  // Load Revenue Effect
  loadRevenue$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminStatisticsActions.loadRevenue),
      mergeMap(({ period, startDate, endDate }) =>
        this.adminStatisticsService.getRevenue(period, startDate, endDate).pipe(
          map((revenue) =>
            AdminStatisticsActions.loadRevenueSuccess({ revenue })
          ),
          catchError((err) =>
            of(
              AdminStatisticsActions.loadRevenueFailure({
                error: err.message || 'Unknown error',
              })
            )
          )
        )
      )
    )
  );

  // Load Evolution Effect
  loadEvolution$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminStatisticsActions.loadEvolution),
      mergeMap(({ period, startDate, endDate }) =>
        this.adminStatisticsService.getSeries(period, startDate, endDate).pipe(
          map((series) =>
            AdminStatisticsActions.loadEvolutionSuccess({ series })
          ),
          catchError((err) =>
            of(
              AdminStatisticsActions.loadEvolutionFailure({
                error: err.message || 'Unknown error',
              })
            )
          )
        )
      )
    )
  );

  // Load Heatmap Effect
  loadHeatmap$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminStatisticsActions.loadHeatmap),
      switchMap(() =>
        this.adminStatisticsService.getWeeklyClientHeatmap().pipe(
          map((heatmap) =>
            AdminStatisticsActions.loadHeatmapSuccess({ heatmap })
          ),
          catchError((err) =>
            of(
              AdminStatisticsActions.loadHeatmapFailure({ error: err.message })
            )
          )
        )
      )
    )
  );

  // Load Barbers Performance Effect
  loadBarberPerformances$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AdminStatisticsActions.loadBarberPerformances),
      mergeMap(({ period, startDate, endDate }) =>
        this.adminStatisticsService
          .getBarbersPerformance(period, startDate, endDate)
          .pipe(
            map((performances) =>
              AdminStatisticsActions.loadBarberPerformancesSuccess({
                performances,
              })
            ),
            catchError((err) =>
              of(
                AdminStatisticsActions.loadBarberPerformancesFailure({
                  error: err.message,
                })
              )
            )
          )
      )
    )
  );

    // Load Client Stats Effect
    loadClientStats$ = createEffect(() =>
        this.actions$.pipe(
          ofType(AdminStatisticsActions.loadClientStats),
          mergeMap(() =>
            this.adminStatisticsService.getClientsStatistics().pipe(
              map(stats =>
                AdminStatisticsActions.loadClientStatsSuccess({ clientStats: stats })
              ),
              catchError(err =>
                of(AdminStatisticsActions.loadClientStatsFailure({
                  error: err.message || 'Unknown error'
                }))
              )
            )
          )
        )
      );

    // Load Top Services Effect
    loadServicesPopularity$ = createEffect(() =>
        this.actions$.pipe(
          ofType(AdminStatisticsActions.loadServicesPopularity),
          mergeMap(() =>
            this.adminStatisticsService.getTopServices().pipe(
              map(response =>
                AdminStatisticsActions.loadServicesPopularitySuccess({ servicePopularity: response.topServicesByCount })
              ),
              catchError(error =>
                of(AdminStatisticsActions.loadServicesPopularityFailure({ error }))
              )
            )
          )
        )
      );

  constructor(
    private actions$: Actions,
    private adminStatisticsService: AdminStatisticsService
  ) {}
}
