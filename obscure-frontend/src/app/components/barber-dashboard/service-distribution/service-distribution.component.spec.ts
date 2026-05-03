import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceDistributionComponent } from './service-distribution.component';

describe('ServiceDistributionComponent', () => {
  let component: ServiceDistributionComponent;
  let fixture: ComponentFixture<ServiceDistributionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceDistributionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceDistributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
