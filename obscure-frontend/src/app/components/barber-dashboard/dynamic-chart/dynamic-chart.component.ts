import { Component, Input, AfterViewInit, ViewChild, ElementRef, OnDestroy, OnChanges, SimpleChanges, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Chart, ChartData, ChartConfiguration, ChartOptions, registerables } from 'chart.js';
import { Store } from '@ngrx/store';
Chart.register(...registerables);

export interface DynamicChartData {
  labels: string[];
  values: number[];
  details?: string[];
}

@Component({
  selector: 'app-dynamic-chart',
  templateUrl: './dynamic-chart.component.html',
  styleUrls: ['./dynamic-chart.component.scss']
})
export class DynamicChartComponent implements AfterViewInit, OnDestroy, OnChanges {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  @Input() chartType: 'bar' | 'line' | 'doughnut' = 'bar';
  @Input() chartData!: DynamicChartData;
  @Input() xAxisLabel: string = '';
  @Input() yAxisLabel: string = '';
  @Input() chartLabel: string = '';

  chart!: Chart;
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private store: Store) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser && this.chartData) {
      this.createChart();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.chart && changes['chartData'] && this.chartData) {
      this.chart.data.labels = this.chartData.labels;
      this.chart.data.datasets[0].data = this.chartData.values;
      if (this.chart.options.scales && this.chart.options.scales['y']) {
        this.chart.options.scales['y'].suggestedMax = Math.max(...this.chartData.values) + 10;
      }
      this.chart.update();
    }
  }

  createChart(): void {
    const labels = Array.isArray(this.chartData?.labels) ? this.chartData.labels : [];
    const dataValues = Array.isArray(this.chartData?.values) ? this.chartData.values : [];
    const maxValue = dataValues.length > 0 ? Math.max(...dataValues) : 0;

    const dataset: any = {
      label: this.chartLabel,
      data: dataValues,
      borderColor: '#4e73df',      // primary accent color
      borderWidth: 2,              // thicker border
      pointBackgroundColor: '#ffffff',
      pointBorderColor: '#4e73df',
      pointHoverBackgroundColor: '#4e73df',
      pointHoverBorderColor: '#ffffff'
    };

    if (this.chartType === 'bar') {
      dataset.backgroundColor = '#4e73df';
    } else if (this.chartType === 'line') {
      dataset.backgroundColor = 'rgba(78, 115, 223, 0.1)';
      dataset.tension = 0.4;
      dataset.pointRadius = 5;
      dataset.pointHoverRadius = 7;
      dataset.fill = true;
    } else if (this.chartType === 'doughnut') {
      dataset.backgroundColor = [
        '#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b', '#858796'
      ];
      dataset.hoverOffset = 10;
    }

    const data: ChartData<'bar' | 'line' | 'doughnut'> = { labels, datasets: [dataset] };

    const options: ChartOptions<'bar' | 'line' | 'doughnut'> = {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 20, bottom: 20, left: 15, right: 15 } },
      plugins: {
        legend: {
          display: !!this.chartLabel,
          labels: {
            font: { family: 'Poppins, sans-serif', size: 12 },
            color: '#333'
          },
          position: 'bottom'
        },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,0.7)',
          titleFont: { family: 'Poppins, sans-serif', size: 14, weight: 600 },
          bodyFont: { family: 'Poppins, sans-serif', size: 12 },
          padding: 10,
          cornerRadius: 4,
          callbacks: {
            label: context => {
              const value = context.dataset.data[context.dataIndex];
              const detail = this.chartData.details?.[context.dataIndex] || '';
              return `${this.chartLabel}: ${value}${detail ? ' - ' + detail : ''}`;
            }
          }
        }
      },
      interaction: { mode: 'index', intersect: false },
      ...(this.chartType !== 'doughnut' && {
        scales: {
          x: {
            grid: { display: false },
            title: { display: true, text: this.xAxisLabel, font: { family: 'Poppins', size: 12 } },
            ticks: { color: '#6e707e', font: { family: 'Poppins', size: 12 } }
          },
          y: {
            beginAtZero: true,
            suggestedMax: maxValue + 10,
            grid: { color: 'rgba(234, 236, 244, 0.8)' },
            title: { display: true, text: this.yAxisLabel, font: { family: 'Poppins, sans-serif', size: 12 } },
            ticks: { color: '#6e707e', font: { family: 'Poppins, sans-serif', size: 12 } }
          }
        }
      })
    };

    const config: ChartConfiguration<'bar' | 'line' | 'doughnut'> = { type: this.chartType, data, options };
    if (this.chart) this.chart.destroy();
    this.chart = new Chart(this.chartCanvas.nativeElement, config);
  }

  ngOnDestroy(): void {
    if (this.chart) this.chart.destroy();
  }
}
