import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
  ValidatorFn,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { AuthState } from '../../../store/auth/auth.state';
import { Router, RouterOutlet } from '@angular/router';
import { register } from '../../../store/auth/auth.actions';
import { MatError } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { selectAuthError, selectIsLoggedIn } from '../../../store/auth/auth.selector';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterOutlet, MatError, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  signupForm!: FormGroup;

  passwordMatchValidator: ValidatorFn = (
    control: AbstractControl
  ): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const retypePassword = control.get('retypePassword')?.value;
    return password !== retypePassword ? { passwordMismatch: true } : null;
  };

  constructor(
    private snackbar: MatSnackBar,
    private router: Router,
    private store: Store<{ auth: AuthState }>
  ) {}

  ngOnInit(): void {
    this.signupForm = new FormGroup(
      {
        username: new FormControl('', Validators.required),
        phone: new FormControl('', Validators.required),
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', Validators.required),
        retypePassword: new FormControl('', Validators.required),
      },
      { validators: this.passwordMatchValidator }
    );
  }

  register() {
    console.log(this.signupForm.value);
    if (this.signupForm.valid) {
      this.store.dispatch(register({ data: this.signupForm.value }));

      this.store.select(selectIsLoggedIn).subscribe((isLoggedIn) => {
        if (isLoggedIn) {
          this.snackbar.open('User registered successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar'],
          });
        }

        else {
          this.store.select(selectAuthError).subscribe((error) => {
            console.log(error.error.message);
            this.snackbar.open(error.error.message, 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar'],
            });
          })
        }
      });
    }
  }
}
