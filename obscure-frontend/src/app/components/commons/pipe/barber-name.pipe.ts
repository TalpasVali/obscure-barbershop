// barber-name.pipe.ts
import { Pipe, PipeTransform } from "@angular/core";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { selectAllBarbers } from "../../../store/barbers/barbers.selectors";
import { Barber } from "../../../store/barbers/barbers.state";

@Pipe({ name: 'barberName' })
export class BarberNamePipe implements PipeTransform {
  constructor(private store: Store) {}

  transform(id: string): Observable<string> {
    return this.store.select(selectAllBarbers).pipe(
      map((barbers: Barber[]) => {
        const found = barbers.find(b => b._id === id);
        return found ? found.name : 'Unknown Barber';
      })
    );
  }
}
