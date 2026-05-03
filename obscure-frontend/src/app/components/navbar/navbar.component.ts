import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';

import { MenuSections } from '../commons/menu-sections';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { logout, userProfile } from '../../store/auth/auth.actions';
import { Observable } from 'rxjs';
import { User } from '../../store/auth/auth.state';
import { selectUser } from '../../store/auth/auth.selector';

@Component({
    selector: 'app-navbar',
    imports: [
        RouterModule,
        MatListModule,
        CommonModule
    ],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isMenuOpen = false;
  menuSections = MenuSections;
  user$: Observable<any>

  constructor(private store: Store){
    this.store.dispatch(userProfile());
    this.user$ = this.store.select(selectUser);
  }

  logout() {
    this.store.dispatch(logout())
  }
}
