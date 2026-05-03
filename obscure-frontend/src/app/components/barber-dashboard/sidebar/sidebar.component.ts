import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../../store/auth/auth.selector';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() selectedItem!: string;
  @Output() selectionChanged = new EventEmitter<string>();
  user$: Observable<any>;

  constructor(private store: Store) { 
    this.user$ = this.store.select(selectUser);
  }

  selectItem(item: string) {
    this.selectedItem = item;
    this.selectionChanged.emit(item);
  }
}
