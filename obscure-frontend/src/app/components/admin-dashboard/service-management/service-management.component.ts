import { Component } from '@angular/core';
import { selectAllServices } from '../../../store/services/services.selectors';
import { createService, deleteService, loadServices, updateService } from '../../../store/services/services.actions';
import { MatDialog } from '@angular/material/dialog';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, combineLatest, startWith, debounceTime, map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AddEditServiceDialogsComponent } from './dialogs/add-edit-service-dialogs/add-edit-service-dialogs.component';
import { DeleteServiceDialogComponent } from './dialogs/delete-service-dialog/delete-service-dialog.component';

@Component({
  selector: 'app-service-management',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './service-management.component.html',
  styleUrl: './service-management.component.scss'
})
export class ServiceManagementComponent {
  services$: Observable<any> = this.store.select(selectAllServices);

  searchControl = new FormControl('');

  filteredServices$!: Observable<any[]>;

  constructor(private store: Store, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.store.dispatch(loadServices());

    this.filteredServices$ = combineLatest([
      this.services$,
      this.searchControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        map((v) => v?.toLowerCase())
      ),
    ]).pipe(
      map(([services, searchTerm]) => {
        console.log(services)
        return services.filter((service: any) => {
          const matchesSearch =
          service.name.toLowerCase().includes(searchTerm || '') ||
          service.type.toLowerCase().includes(searchTerm || '');

          return matchesSearch;
        });
      })
    );
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  }

  addService() {
    const dialogRef = this.dialog.open(AddEditServiceDialogsComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(createService({ service: result }));
      }
    });
  }

  deleteService(service: any) {
    const dialogRef = this.dialog.open(DeleteServiceDialogComponent, {
      data: service,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(deleteService({ serviceId: service._id }));
      }
  });
}


  editService(service: any) {
    const dialogRef = this.dialog.open(AddEditServiceDialogsComponent, {
      width: '600px',
      data: service,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(updateService({serviceId: service._id, service: result }));
      }
    });
  }
}
