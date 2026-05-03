import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../../store/auth/auth.selector';
import { updateBarber } from '../../../store/barbers/barbers.actions';

@Component({
  selector: 'app-account-details',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './account-details.component.html',
  styleUrl: './account-details.component.scss',
})
export class AccountDetailsComponent implements OnInit {
  form: FormGroup;
  showPasswordSection = false;
  user$!: Observable<any>;
  imagePreview: string | ArrayBuffer | null = null;

  userId!: string;

  constructor(private fb: FormBuilder, private store: Store) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      image: [null],
      currentPassword: [''],
      newPassword: [''],
      confirmPassword: [''],
    });

    this.user$ = this.store.select(selectUser);
  }

  ngOnInit(): void {
    this.user$.subscribe((user) => {
      this.userId = user._id;
      if (user) {
        this.form.patchValue({
          name: user.name,
          email: user.email,
          phone: user.phone,
          image: user.imageUrl,
        });
      }
    });
  }

  togglePasswordSection(): void {
    this.showPasswordSection = !this.showPasswordSection;
  }

  onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.form.patchValue({ image: file });

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result; // base64 string
      };
      reader.readAsDataURL(file);
    }
  }

  saveChanges(): void {
    if (!this.userId) return;

    if (this.form.valid) {
      const formData = new FormData();
      formData.append('name', this.form.value.name);
      formData.append('email', this.form.value.email);
      formData.append('phone', this.form.value.phone);

      if (this.form.value.image) {
        formData.append('image', this.form.value.image);
      }

      if (this.form.value.currentPassword) {
        formData.append('currentPassword', this.form.value.currentPassword);
        formData.append('newPassword', this.form.value.newPassword);
        formData.append('confirmPassword', this.form.value.confirmPassword);
      }

      this.store.dispatch(
        updateBarber({ id: this.userId, barber: formData })
      );
    }
  }

  cancel(): void {
    this.form.reset();
  }
}
