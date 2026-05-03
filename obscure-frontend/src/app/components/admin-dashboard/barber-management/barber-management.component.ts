import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { combineLatest, debounceTime, map, Observable, startWith } from 'rxjs';
import { AddUserDialogComponent } from '../user-management/dialogs/add-user-dialog/add-user-dialog.component';
import { DeleteUserDialogComponent } from '../user-management/dialogs/delete-user-dialog/delete-user-dialog.component';
import { selectAllBarbers } from '../../../store/barbers/barbers.selectors';
import { addBarber, deleteBarber, loadBarbers, updateBarber } from '../../../store/barbers/barbers.actions';
import { AddBarberDialogComponent } from './dialogs/add-barber-dialog/add-barber-dialog.component';
import { DeleteBarberDialogComponent } from './dialogs/delete-barber-dialog/delete-barber-dialog.component';

@Component({
  selector: 'app-barber-management',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './barber-management.component.html',
  styleUrl: './barber-management.component.scss'
})
export class BarberManagementComponent {
  barbers$: Observable<any> = this.store.select(selectAllBarbers);

  searchControl = new FormControl('');

  filteredBarbers$!: Observable<any[]>;

  constructor(private store: Store, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.store.dispatch(loadBarbers());

    this.filteredBarbers$ = combineLatest([
      this.barbers$,
      this.searchControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        map((v) => v?.toLowerCase())
      ),
    ]).pipe(
      map(([barbers, searchTerm]) => {
        return barbers.filter((user: any) => {
          const matchesSearch =
            user.name.toLowerCase().includes(searchTerm || '') ||
            user.email.toLowerCase().includes(searchTerm || '');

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

  addBarber() {
    const dialogRef = this.dialog.open(AddBarberDialogComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(addBarber({ barber: result }));
      }
    });
  }

  deleteBarber(barber: any) {
    const dialogRef = this.dialog.open(DeleteBarberDialogComponent, {
      data: barber,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(deleteBarber({ id: barber._id }));
      }
  });
}


  editBarber(barber: any) {
    const dialogRef = this.dialog.open(AddBarberDialogComponent, {
      width: '600px',
      data: barber,
    });
    console.log(barber);

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(updateBarber({id: barber._id, barber: result }));
      }
    }
  )}
}
