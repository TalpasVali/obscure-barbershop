import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';

import { AuthService } from '../../services/auth/auth.service';
import { Store } from '@ngrx/store';
import { login, register } from '../../store/auth/auth.actions';
import { AuthState } from '../../store/auth/auth.state';
import { Router, RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-login',
    imports: [RouterOutlet],
    providers: [],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  signupForm!: FormGroup;
  loginForm!: FormGroup;

  constructor(
    private authService: AuthService,
    private snackbar: MatSnackBar,
    private router: Router,
    private store: Store<{auth: AuthState}>
  ) {
    
  }

  ngOnInit(): void {
    this.signupForm = new FormGroup({
      username: new FormControl('', Validators.required),
      phone: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });

    this.loginForm = new FormGroup({
      email: new FormControl('admin@admin.ro', [Validators.required, Validators.email]),
      password: new FormControl('admin', Validators.required)
    });
  }

  onSignup(): void {
    if (this.signupForm.valid) {
      this.store.dispatch(register({data: this.signupForm.value}))
  
        // fa reset formularului 
        // verifica erorile si afiseaza mesaje de eroare sau de succes
    }
  }

  onLogin(): void {
    if (this.loginForm.valid) {
      this.store.dispatch(login({ credentials: { email: 'admin@admin.ro', password: 'admin' } }));
        // verifica erorile si afiseaza mesaje de eroare sau de succes
    }
  }

}
