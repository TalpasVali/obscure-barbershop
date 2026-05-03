import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { debounceTime, map, startWith } from 'rxjs/operators';
import { addUser, deleteUser, editUser, getUsers } from '../../../store/auth/auth.actions';
import { combineLatest, Observable } from 'rxjs';
import { state } from '@angular/animations';
import { getAllUsers } from '../../../store/auth/auth.selector';
import { AddUserDialogComponent } from './dialogs/add-user-dialog/add-user-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { DeleteUserDialogComponent } from './dialogs/delete-user-dialog/delete-user-dialog.component';

interface User {
  name: string;
  email: string;
  role: string;
  initials: string;
  color: string;
}

@Component({
  selector: 'app-user-management',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss'],
})
export class UserManagementComponent implements OnInit {
  users$: Observable<any> = this.store.select(getAllUsers);

  searchControl = new FormControl('');

  filteredUsers$!: Observable<any[]>;

  constructor(private store: Store, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.store.dispatch(getUsers());

    this.filteredUsers$ = combineLatest([
      this.users$,
      this.searchControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        map((v) => v?.toLowerCase())
      ),
    ]).pipe(
      map(([users, searchTerm]) => {
        return users.filter((user: any) => {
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

  addUser() {
    const dialogRef = this.dialog.open(AddUserDialogComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(addUser({ user: result }));
      }
    });
  }

  deleteUser(user: any) {

    const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
      data: user,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(result);
      if (result) {
        this.store.dispatch(deleteUser({ id: user._id }));
      }
  });
}


  editUser(user: any) {
    const dialogRef = this.dialog.open(AddUserDialogComponent, {
      width: '600px',
      data: user,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.store.dispatch(editUser({id: user._id, user: result }));
      }
    });
  }
}
