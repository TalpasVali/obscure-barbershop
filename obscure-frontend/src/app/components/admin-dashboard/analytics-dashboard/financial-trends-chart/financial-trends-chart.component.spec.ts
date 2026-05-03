import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinancialTrendsChartComponent } from './financial-trends-chart.component';

describe('FinancialTrendsChartComponent', () => {
  let component: FinancialTrendsChartComponent;
  let fixture: ComponentFixture<FinancialTrendsChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialTrendsChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinancialTrendsChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
