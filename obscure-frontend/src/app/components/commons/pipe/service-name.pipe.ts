import { Pipe, PipeTransform } from "@angular/core";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { selectAllServices } from "../../../store/services/services.selectors";
import { Service } from "../../../store/services/services.state";

@Pipe({ name: 'serviceName' })
export class ServiceNamePipe implements PipeTransform {
  constructor(private store: Store) {}

  transform(id: string): Observable<string> {
    return this.store.select(selectAllServices).pipe(
      map((service: Service[]) => {
        const found = service.find(s => s._id === id);
        return found ? found.name : 'Unknown Service';
      })
    );
  }
}
