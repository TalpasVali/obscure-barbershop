import { createAction, props } from '@ngrx/store';

export const login = createAction(
  '[Auth] Login',
  props<{ credentials: { email: string; password: string } }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ currentUser: any, token: string }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: any }>()
);

// Register

export const register = createAction(
  '[Auth] Register',
  props<{ data: { username: string; email: string; password: string; phone: string } }>()
);

export const registerSuccess = createAction(
  '[Auth] Register Success',
  props<{ currentUser: any, token: string }>()
);

export const registerFailure = createAction(
  '[Auth] Register Failure',
  props<{ error: any }>()
);

// Profile

export const userProfile = createAction('[Auth] User Profile');

export const userProfileSuccess = createAction(
  '[Auth] User Profile Success',
  props<{ currentUser: any }>()
);

export const userProfileFailure = createAction(
  '[Auth] User Profile Failure',
  props<{ error: any }>()
);


// Get users
export const getUsers = createAction('[Auth] Get Users');
export const getUsersSuccess = createAction(
  '[Auth] Get Users Success',
  props<{ users: any[] }>()
);
export const getUsersFailure = createAction(
  '[Auth] Get Users Failure',
  props<{ error: any }>()
);


// Delete user
export const deleteUser = createAction(
  '[Auth] Delete User',
  props<{ id: string }>()
);
export const deleteUserSuccess = createAction(
  '[Auth] Delete User Success',
  props<{ id: string }>()
);
export const deleteUserFailure = createAction(
  '[Auth] Delete User Failure',
  props<{ error: any }>()
);



// Add user
export const addUser = createAction(
  '[Auth] Add User',
  props<{ user: any }>()
);
export const addUserSuccess = createAction(
  '[Auth] Add User Success',
  props<{ user: any }>()
);
export const addUserFailure = createAction(
  '[Auth] Add User Failure',
  props<{ error: any }>()
);


// Edit user
export const editUser = createAction(
  '[Auth] Edit User',
  props<{id: string,  user: any }>()
);
export const editUserSuccess = createAction(
  '[Auth] Edit User Success',
  props<{ user: any }>()
);
export const editUserFailure = createAction(
  '[Auth] Edit User Failure',
  props<{ error: any }>()
);


export const logout = createAction('[Auth] Logout');
