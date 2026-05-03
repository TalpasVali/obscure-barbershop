import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarberManagementComponent } from './barber-management.component';

describe('BarberManagementComponent', () => {
  let component: BarberManagementComponent;
  let fixture: ComponentFixture<BarberManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarberManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BarberManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
