import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';

@Component({
    selector: 'app-service-section',
    imports: [CommonModule],
    templateUrl: './service-section.component.html',
    styleUrl: './service-section.component.scss'
})
export class ServiceSectionComponent {
  @Input() services: any[] = [];

  constructor(private store: Store) {
  }
}
