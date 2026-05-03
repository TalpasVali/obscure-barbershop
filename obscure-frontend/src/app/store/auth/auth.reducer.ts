import { createReducer, on } from '@ngrx/store';
import { initialAuthState } from './auth.state';
import * as AuthActions from './auth.actions';

export const authReducer = createReducer(
  initialAuthState,

  // Get users
  on(AuthActions.getUsers, state => ({
    ...state,
    isLoading: true
  })),
  on(AuthActions.getUsersSuccess, (state, { users }) => ({
    ...state,
    isLoading: false,
    users: users
  })),
  on(AuthActions.getUsersFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error: error
  })),




  // Login
  on(AuthActions.loginSuccess, (state, { currentUser, token }) => ({
    ...state,
    isLoggedIn: true,
    currentUser,
    token
  })),

on(AuthActions.loginFailure, (state, { error }) => ({
  ...state,
  isLoggedIn: false,
  users: null,
  currentUser: null,
  token: null,
  error: error
})),


// Register
  on(AuthActions.registerSuccess, (state, { currentUser, token }) => ({
    ...state,
    isLoggedIn: true,
    currentUser,
    token
  })),

  on(AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    isLoggedIn: false,
    user: null,
    token: null,
    error: error
  })),


// Logout
  on(AuthActions.logout, state => ({
    ...state,
    isLoggedIn: false,
    users: null,
    currentUser: null,
    token: null
  })),

  // Profile
  on(AuthActions.userProfileSuccess, (state, { currentUser }) => ({
    ...state,
    isLoggedIn: true,
    currentUser
  }))
);
