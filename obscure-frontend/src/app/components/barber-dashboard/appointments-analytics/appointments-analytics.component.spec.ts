import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentsAnalyticsComponent } from './appointments-analytics.component';

describe('AppointmentsAnalyticsComponent', () => {
  let component: AppointmentsAnalyticsComponent;
  let fixture: ComponentFixture<AppointmentsAnalyticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentsAnalyticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppointmentsAnalyticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
