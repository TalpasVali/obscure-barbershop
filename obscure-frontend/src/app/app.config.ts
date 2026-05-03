import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { AuthEffects } from './store/auth/auth.effects';
import { authReducer } from './store/auth/auth.reducer';
import { BarbersEffects } from './store/barbers/barbers.effects';
import { barbersReducer } from './store/barbers/barbers.reducer';
import { appointmentsReducer } from './store/appointments/appointments.reducer';
import { AppointmentsEffects } from './store/appointments/appointments.effects';
import { MatDialog } from '@angular/material/dialog';
import { servicesReducer } from './store/services/services.reducer';
import { ServicesEffects } from './store/services/services.effects';
import { ReviewEffects } from './store/review/review.effects';
import { reviewReducer } from './store/review/review.reducer';
import { statsReducer } from './store/stats/stats.reducer';
import { StatsEffects } from './store/stats/stats.effects';
import { galleryReducer } from './store/image/gallery.reducer';
import { GalleryEffects } from './store/image/gallery.effects';
import { AdminStatisticsEffects } from './store/admin-statistics/admin-statistics.effects';
import { adminStatisticsReducer } from './store/admin-statistics/admin-statistics.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(),
    provideStore({ 
      auth: authReducer, 
      barbers: barbersReducer, 
      appointments: appointmentsReducer ,
      services: servicesReducer,
      review: reviewReducer,
      stats: statsReducer,
      gallery: galleryReducer,
      adminStatistics: adminStatisticsReducer
    }),
    provideEffects([
      AuthEffects, 
      BarbersEffects, 
      AppointmentsEffects,
      ServicesEffects,
      ReviewEffects,
      StatsEffects,
      GalleryEffects,
      AdminStatisticsEffects
    ]),
    provideStoreDevtools({
      maxAge: 25, // numărul maxim de acțiuni reținute în istoric
      logOnly: false, // setează true dacă vrei să dezactivezi scrierea în store în producție
    }),
    importProvidersFrom(MatDialog),
    provideRouter(routes),
  ]
};
