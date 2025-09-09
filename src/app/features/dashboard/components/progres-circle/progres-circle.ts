import { Component, Input, OnInit } from '@angular/core';
import { NgCircleProgressModule } from 'ng-circle-progress';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progres-circle',
  standalone: true,
  imports: [NgCircleProgressModule, CommonModule],
  templateUrl: './progres-circle.html',
  styleUrl: './progres-circle.css'
})
export class ProgresCircle implements OnInit {
  @Input() title: string = 'Progreso Temporal';
  @Input() color: string = '#4f46e5';
  @Input() size: number = 120;
  @Input() strokeWidth: number = 12;
  @Input() description: string = 'Tiempo transcurrido';
  @Input() startDate!: Date; // Fecha de inicio (requerida)
  @Input() maxMonths: number = 6; // Máximo de meses (por defecto 6)
  
  percentage: number = 0;
  displayText: string = '';
  monthsElapsed: number = 0;
  
  ngOnInit() {
    this.calculateProgress();
  }
  
  private calculateProgress() {
    if (!this.startDate) {
      this.percentage = 0;
      this.displayText = 'Sin fecha de inicio';
      return;
    }
    
    this.monthsElapsed = this.calculateMonthsFromStart(this.startDate);
    
    this.percentage = Math.min(Math.round((this.monthsElapsed / this.maxMonths) * 100), 100);
    
    this.displayText = `${this.monthsElapsed.toFixed(1)} de ${this.maxMonths} meses`;
  }
  
  private calculateMonthsFromStart(startDate: Date): number {
    const now = new Date();
    const diffTime = now.getTime() - startDate.getTime();
    
    if (diffTime < 0) {
      return 0;
    }
    
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays / 30.44; // Promedio de días por mes
  }
  
  get isComplete(): boolean {
    return this.percentage >= 100;
  }
  
  get timeInfo(): string {
    const days = Math.floor(this.monthsElapsed * 30.44);
    return `${days} días transcurridos`;
  }
}