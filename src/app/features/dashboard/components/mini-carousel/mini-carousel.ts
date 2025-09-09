import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-mini-carousel',
  imports: [],
  templateUrl: './mini-carousel.html',
  styleUrl: './mini-carousel.css'
})
export class MiniCarousel implements OnInit {
  images = [
    'assets/img/img1.png',
    'assets/img/img2.png',
    'assets/img/img3.png'
  ];

  currentIndex = 0;

  ngOnInit() {
    this.startCarousel();
  }

  startCarousel() {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, 2500);
  }
}
