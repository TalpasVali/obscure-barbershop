import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import * as AuthActions from './auth.actions';
import { mergeMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SpinnerService } from '../../components/loader/spinner.service';

@Injectable()
export class AuthEffects {



   //
  // 1) Show spinner for *all* API actions:
  //
  showSpinner$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          AuthActions.userProfile,
          AuthActions.login,
          AuthActions.register,
          AuthActions.getUsers,
          AuthActions.deleteUser,
          AuthActions.addUser,
          AuthActions.editUser
        ),
        tap(() => this.spinner.show())
      ),
    { dispatch: false }
  );

  //
  // 2) Hide spinner on *all* success or failure:
  //
  hideSpinner$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          AuthActions.userProfileSuccess,
          AuthActions.userProfileFailure,
          AuthActions.loginSuccess,
          AuthActions.loginFailure,
          AuthActions.registerSuccess,
          AuthActions.registerFailure,
          AuthActions.getUsersSuccess,
          AuthActions.getUsersFailure
        ),
        tap(() => this.spinner.hide())
      ),
    { dispatch: false }
  );


  // Profile
  profile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.userProfile),
    
      mergeMap(() =>
        this.authService.getUsersDetails().pipe(
          map((response) =>
            AuthActions.userProfileSuccess({ currentUser: response })
          ),
          catchError((error) => of(AuthActions.userProfileFailure({ error })))
        )
      )
    )
  );

  // profileFailure$ = createEffect(
  //   () =>
  //     this.actions$.pipe(
  //       ofType(AuthActions.userProfileFailure),
  //       tap(({ error }) => {
  //         console.log('Error fetching user profile:', error);
  //         this.snackbar.open(error?.error?.message, 'Close', {
  //           duration: 3000,
  //           // panelClass: ['error-snackbar'],
  //         });
  
  //         this.router.navigate(['/login']);
  //       })
  //     ),
  //   { dispatch: false }
  // );
  

  // Login
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap((action) =>
        this.authService.loginUser(action.credentials).pipe(
          map((response: any) =>
            AuthActions.loginSuccess({
              currentUser: response.user,
              token: response.token,
            })
          ),
          catchError((error) => of(AuthActions.loginFailure({ error })))
        )
      )
    )
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ token, currentUser }) => {
          localStorage.setItem('token', token);
          console.log(token)

          if (currentUser.role === 'barber') {
            this.router.navigate(['/barber-dashboard']);
          } else if (currentUser.role === 'admin') {
            this.router.navigate(['/admin-dashboard']);
          } else {
            this.router.navigate(['/home']);
          }
        })
      ),
    { dispatch: false }
  );

  // Register
  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      tap(() => this.router.navigate(['/home'])),
      mergeMap((action) =>
        this.authService.registerUser(action.data).pipe(
          map((response) =>
            AuthActions.registerSuccess({
              currentUser: response.user,
              token: response.token,
            })
          ),
          catchError((error) => of(AuthActions.registerFailure({ error })))
        )
      )
    )
  );

  registerSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        tap(({ token }) => {
          localStorage.setItem('token', token);
          this.router.navigate(['/home']);
        })
      ),
    { dispatch: false }
  );

  // Snackbars
  showError$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginFailure, AuthActions.registerFailure),
        tap(({ error }) => {
          this.snackbar.open(error.error.message, 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar'],
          });
        })
      ),
    { dispatch: false }
  );

  showLoginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => {
          this.snackbar.open('User logged in successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar'],
          });
        })
      ),
    { dispatch: false } // <- important
  );

  showRegisterSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        tap(() => {
          this.snackbar.open('User registered successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar'],
          });
        })
      ),
    { dispatch: false } // <- important
  );

  // Delete User
  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.deleteUser),
      mergeMap((action) =>
        this.authService.deleteUser(action.id).pipe(
          map(() => AuthActions.getUsers()),
          catchError((error) => of(AuthActions.deleteUserFailure({ error })))
        )
      )
    )
  );

  // Add User
  addUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.addUser),
      mergeMap((action) =>
        this.authService.addUser(action.user).pipe(
          map(() => AuthActions.getUsers()),
          catchError((error) => of(AuthActions.addUserFailure({ error })))
        )
      )
    )
  );

  // Get Users
  getUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.getUsers),
      mergeMap(() =>
        this.authService.getUsers().pipe(
          map((response) => AuthActions.getUsersSuccess({ users: response })),
          catchError((error) => of(AuthActions.getUsersFailure({ error })))
        )
      )
    )
  );

  // Edit User
  editUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.editUser),
      mergeMap((action) =>
        this.authService.editUser(action.id, action.user).pipe(
          map(() => AuthActions.getUsers()),
          catchError((error) => of(AuthActions.editUserFailure({ error })))
        )
      )
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        })
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private router: Router,
    private snackbar: MatSnackBar,
    private spinner: SpinnerService
  ) {}
}
