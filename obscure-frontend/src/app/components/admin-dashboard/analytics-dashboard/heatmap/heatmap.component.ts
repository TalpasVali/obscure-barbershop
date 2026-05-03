import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadHeatmap } from '../../../../store/admin-statistics/admin-statistics.actions';
import { map, Observable } from 'rxjs';
import { selectHeatmap, selectHeatmapLoading } from '../../../../store/admin-statistics/admin-statistics.selectors';
import { Heatmap } from '../../../../store/admin-statistics/admin-statistics.state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heatmap',
  imports: [CommonModule],
  templateUrl: './heatmap.component.html',
  styleUrl: './heatmap.component.scss'
})
export class HeatmapComponent implements OnInit {
  heatmap$!: Observable<Heatmap | null>;
  loading$!: Observable<boolean>;
  maxValue$!: Observable<number>;

  constructor(private store: Store) {}

  ngOnInit() {
    // declanșăm încărcarea
    this.store.dispatch(loadHeatmap());

    this.heatmap$ = this.store.select(selectHeatmap);
    this.loading$ = this.store.select(selectHeatmapLoading);

    // calculăm maximul pentru scala de culori
    this.maxValue$ = this.heatmap$.pipe(
      map(h => {
        console.log('heatmap', h?.data.flat());
        if (!h) return 0;
        return Math.max(...h.data.flat());
      })
    );
  }

  /** returnează un rgba albastru cu alpha între 0.2 și 1.0 proporțional cu valoarea/value în raport cu max */
  getBgColor(value: number, max: number): string {
    if (!max) return 'rgba(33,150,243,0.2)';
    const alpha = 0.2 + (value / max) * 0.8;
    return `rgba(33,150,243,${alpha})`;
  }
}
