import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-barber-dialog',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-barber-dialog.component.html',
  styleUrl: './add-barber-dialog.component.scss'
})
export class AddBarberDialogComponent {
  form: FormGroup;

  previewUrl: string | ArrayBuffer | null = null;

  isEditing: boolean = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddBarberDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEditing = true;
      this.previewUrl = data.imageUrl || null;
      this.form = this.fb.group({
        password: [''],
        newPassword: [''],
        confirmPassword: [''],
        phone: [data.phone, Validators.required],
        name: [data.name, Validators.required],
        email: [data.email, [Validators.required, Validators.email]],
        managementRole: [data.managementRole, Validators.required],
        image: [data.imageUrl],
      });
    }
    else {
      this.form = this.fb.group({
        password: ['', Validators.required],
        phone: ['', Validators.required],
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        managementRole: ['', Validators.required],
        image: [null],
      });
    }
   
  }

  submit(): void {
    if (this.form.valid) {
      const formData = new FormData();
  
      formData.append('name', this.form.get('name')?.value);
      formData.append('phone', this.form.get('phone')?.value);
      formData.append('email', this.form.get('email')?.value);
      formData.append('password', this.form.get('password')?.value);
      formData.append('managementRole', this.form.get('managementRole')?.value); 
  
      const imageFile = this.form.get('image')?.value;
      if (imageFile) {
        formData.append('image', imageFile); 
      } 

      console.log(formData.get('managementRole'));
    

      this.dialogRef.close(formData); 
      
    }
  }
  

  cancel(): void {
    this.dialogRef.close();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();

      this.form.patchValue({
        image: file,
      });
  
      reader.onload = e => {
        this.previewUrl = reader.result;
      };
  
      reader.readAsDataURL(file);
    }
  }
}
