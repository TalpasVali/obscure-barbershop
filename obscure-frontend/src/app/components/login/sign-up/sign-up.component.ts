import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { login } from '../../../store/auth/auth.actions';
import { AuthState } from '../../../store/auth/auth.state';
import { selectAuthError, selectIsLoggedIn } from '../../../store/auth/auth.selector';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent implements OnInit {

  loginForm!: FormGroup;

  constructor(
    private authService: AuthService,
    private snackbar: MatSnackBar,
    private router: Router,
    private store: Store<{ auth: AuthState }>
  ) {

  }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('admin@admin.ro', [Validators.required, Validators.email]),
      password: new FormControl('admin', Validators.required)
    });
  }




  onLogin(): void {
    if (this.loginForm.valid) {
      // this.store.dispatch(login({ credentials: { email: 'dominickFossi@gmail.com', password: 'barber' } }));
      // this.store.dispatch(login({ credentials: { email: 'admin@admin.ro', password: 'admin' } }));
      this.store.dispatch(login({ credentials: { email: 'test@test.com', password: '123' } }));
    }
  }
}
