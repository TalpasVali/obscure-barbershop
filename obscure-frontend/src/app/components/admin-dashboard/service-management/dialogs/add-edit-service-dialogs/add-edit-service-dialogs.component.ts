import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ServiceType } from '../../../../commons/enums/service-type.enum';

@Component({
  selector: 'app-add-edit-service-dialogs',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-edit-service-dialogs.component.html',
  styleUrls: ['./add-edit-service-dialogs.component.scss']
})
export class AddEditServiceDialogsComponent {
  form: FormGroup;

  isEditing: boolean = false;

  serviceTypes = Object.entries(ServiceType); 

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddEditServiceDialogsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if (data) {
      this.isEditing = true;
      this.form = this.fb.group({
        name: [data.name, Validators.required],
        type: [data.type, Validators.required],
        price: [data.price, Validators.required],
        description: [data.description, Validators.required],
        duration: [data.duration, Validators.required]
      });
    }
    else {
      this.form = this.fb.group({
        name: ['', Validators.required],
        type: ['', Validators.required],
        price: ['', Validators.required],
        description: ['', Validators.required],
        duration: ['', Validators.required]
      });
    }
   
  }

  submit(): void {
    if(this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
  

  cancel(): void {
    this.dialogRef.close();
  }
}