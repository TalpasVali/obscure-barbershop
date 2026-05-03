import { Component } from '@angular/core';
import {} from '@angular/common/http';

import { ImageCarouselComponent } from "./image-carousel/image-carousel.component";
import { AuthService } from '../../services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { loadServices } from '../../store/services/services.actions';
import { Observable } from 'rxjs';
import { selectAllServices } from '../../store/services/services.selectors';
import { FilterByPipe } from '../../components/commons/filter.pipe';

@Component({
    selector: 'app-home',
    imports: [ImageCarouselComponent, CommonModule, FilterByPipe],
    providers: [AuthService],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {
  activeTab = 'essentials';

  services$: Observable<any>;

  constructor(private store: Store) {
    this.store.dispatch(loadServices());
    this.services$ = this.store.select(selectAllServices);
  } 

  setTab(tab: string) {
    this.activeTab = tab;
  }

  }
