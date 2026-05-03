import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { loadBarbers } from '../../../store/barbers/barbers.actions';
import { Barber, BarbersState } from '../../../store/barbers/barbers.state';
import { Store } from '@ngrx/store';
import { loadAppointments } from '../../../store/appointments/appointments.actions';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TimePickerDialogComponent } from '../time-picker-dialog/time-picker-dialog.component';
import { Observable } from 'rxjs';
import { selectAllBarbers } from '../../../store/barbers/barbers.selectors';
import { CommonModule } from '@angular/common';
import { Service } from '../../../store/services/services.state';
import { selectAllServices } from '../../../store/services/services.selectors';

@Component({
    selector: 'app-service-scheduling',
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        NgxMaterialTimepickerModule,
        MatDialogModule,
        CommonModule,
        MatOption
    ],
    templateUrl: './service-scheduling.component.html',
    styleUrls: ['./service-scheduling.component.scss']
})
export class ServiceSchedulingComponent {
  appointmentForm: FormGroup = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    barber: new FormControl(''),
    date: new FormControl(''),
    hour: new FormControl(''),
    service: new FormControl(''),
  });

  barbers$: Observable<Barber[]>;
  services$: Observable<Service[]>;

  constructor(
    private store: Store<{ barbers: BarbersState }>,
    private dialog: MatDialog
  ) {
    this.barbers$ = this.store.select(selectAllBarbers);
    this.services$ = this.store.select(selectAllServices);
  }

  submitForm() {
    this.store.dispatch(loadAppointments());
  }

  openDialog() {
    this.dialog.open(TimePickerDialogComponent, {
      width: '700px',
      height: '1000px',
    });
  }
}
