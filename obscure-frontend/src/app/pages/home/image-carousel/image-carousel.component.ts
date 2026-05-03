import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-image-carousel',
    imports: [CommonModule, MatIconModule],
    templateUrl: './image-carousel.component.html',
    styleUrl: './image-carousel.component.scss'
})
export class ImageCarouselComponent {
  slides = [
    { image: 'assets/image1.jpg' },
    { image: 'assets/image2.jpg' },
    { image: 'assets/image3.jpg' },
    // { image: 'assets/image4.jpg'},
    { image: 'assets/image5.jpg' },
    { image: 'assets/image6.jpg' },
  ];
  interval: any;

  constructor() {
    // this.interval = setInterval(() => {
    //   this.nextSlide();
    // }, 3000);
  }

  currentSlide = 0;

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  previousSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  ngOnDestroy() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}
