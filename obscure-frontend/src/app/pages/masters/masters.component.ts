import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { loadBarbers } from '../../store/barbers/barbers.actions';
import { selectAllBarbers } from '../../store/barbers/barbers.selectors';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-masters',
  imports: [CommonModule],
  templateUrl: './masters.component.html',
  styleUrl: './masters.component.scss'
})
export class MastersComponent {
barbers$: Observable<any>

constructor(private store: Store, private router: Router) {

  this.store.dispatch(loadBarbers());

  this.barbers$ = this.store.select(selectAllBarbers);
  
}


getBarbers(barber: any) {
  this.router.navigate(['/masters', barber._id]);
}

}
