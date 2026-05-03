import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { loadBarbers } from '../../store/barbers/barbers.actions';
import { selectAllBarbers } from '../../store/barbers/barbers.selectors';


@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements AfterViewInit {

  @ViewChild('carouselSection') carouselSection!: ElementRef;
  inView = false;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          this.inView = true;
          observer.unobserve(this.carouselSection.nativeElement);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(this.carouselSection.nativeElement);
  }

  private currentIndex$ = new BehaviorSubject<number>(0);

  barbers$: Observable<any>;

  visibleBarbers$: Observable<any>;

  barbersLength = 0;


  currentIndex = 0;
  slideDirection: 'left' | 'right' = 'right';
  animating = false;

  constructor(private store: Store) {
    this.store.dispatch(loadBarbers())
    this.barbers$ = this.store.select(selectAllBarbers);
    this.visibleBarbers$ = combineLatest([this.barbers$, this.currentIndex$]).pipe(
      map(([barbers, currentIndex]) => {

        this.barbersLength = barbers.length
        if (!barbers || barbers.length === 0) {
          return [];
        }
        return [
          barbers[currentIndex % barbers.length],
          barbers[(currentIndex + 1) % barbers.length],
          barbers[(currentIndex + 2) % barbers.length],
        ];
      })
    );

  }
  
  next() {
    if (this.animating) return;
    this.slideDirection = 'right';
    this.animating = true;
    setTimeout(() => {
      this.currentIndex = (this.currentIndex - 1 + this.barbersLength) % this.barbersLength;
      this.currentIndex$.next(this.currentIndex);
      this.animating = false;
    }, 500);
  }
  
  prev() {
    if (this.animating) return;
    this.slideDirection = 'left';
    this.animating = true;
    setTimeout(() => {
      this.currentIndex = (this.currentIndex + 1 ) % this.barbersLength;
      this.currentIndex$.next(this.currentIndex);
      this.animating = false;
    }, 500);
  }
}
