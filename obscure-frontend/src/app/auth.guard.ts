import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  Router
} from '@angular/router';
import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';

// Exemplu cu NgRx (opțional):
import { Store } from '@ngrx/store';
import { selectIsLoggedIn } from './store/auth/auth.selector';
import { AuthState } from './store/auth/auth.state';
import { isPlatformBrowser } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private store: Store<{ auth: AuthState }>,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.store.select(selectIsLoggedIn).pipe(
      take(1), // ia doar prima valoare
      map(isLoggedIn => {
      console.log(isLoggedIn)
        const tokenExists =
          isPlatformBrowser(this.platformId) && localStorage.getItem('token');
        if (isLoggedIn || tokenExists) {
          // this.store.dispatch(userProfile());
          console.log('Token exists:', tokenExists);

          console.log(isLoggedIn)
          return true; // Permite accesul la rută
        } else {
          // Redirecționează la login dacă utilizatorul nu este autentificat
          return this.router.parseUrl('/login');
        }
      })
    );
  }
}
