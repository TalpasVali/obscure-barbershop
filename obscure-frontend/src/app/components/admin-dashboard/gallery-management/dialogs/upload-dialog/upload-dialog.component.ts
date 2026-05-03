import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { select, Store } from '@ngrx/store';
import { loadBarbers } from '../../../../../store/barbers/barbers.actions';
import { loadServices } from '../../../../../store/services/services.actions';
import { selectAllBarbers } from '../../../../../store/barbers/barbers.selectors';
import { selectAllServices } from '../../../../../store/services/services.selectors';

@Component({
  selector: 'app-upload-dialog',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './upload-dialog.component.html',
  styleUrl: './upload-dialog.component.scss'
})
export class UploadDialogComponent implements OnInit {
  form: FormGroup;
  previewUrl = '';

  barbers$ = this.store.select(selectAllBarbers);
  services$ = this.store.select(selectAllServices);

  constructor(
    private dialogRef: MatDialogRef<UploadDialogComponent>,
    private fb: FormBuilder,
    private store: Store
  ) {
    this.form = this.fb.group({
      barber: ['', Validators.required],
      serviceType: ['', Validators.required],
      tags: [''],
      file: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.store.dispatch(loadBarbers());
    this.store.dispatch(loadServices());
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) {
      const file = input.files[0];
      this.form.patchValue({ file });
      this.previewUrl = URL.createObjectURL(file);
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.valid) {
      const { barber, serviceType, tags, file } = this.form.value;
      console.log('Form submitted:', this.form.value);
      this.dialogRef.close({
        file,
        barber,
        serviceType,
        tags
      });
    }
  }
}
