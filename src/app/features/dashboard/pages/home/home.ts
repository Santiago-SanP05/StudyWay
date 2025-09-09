import { Component } from '@angular/core';
import { ProgresCircle } from '../../components/progres-circle/progres-circle';
import { CommonModule } from '@angular/common';
import { NavbarHome } from '../../components/navbar-home/navbar-home'
import { MiniCarousel } from '../../components/mini-carousel/mini-carousel'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProgresCircle, CommonModule,NavbarHome,MiniCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {
  timeProgress = {
    title: 'Tiempo Transcurrido',
    startDate: new Date('2025-05-02'),
    color: '#464464',
    description: 'Progreso temporal del proyecto',
    maxMonths: 6
  };
}