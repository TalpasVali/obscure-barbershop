import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynanicChartComponent } from './dynamic-chart.component';

describe('DynanicChartComponent', () => {
  let component: DynanicChartComponent;
  let fixture: ComponentFixture<DynanicChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynanicChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynanicChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
