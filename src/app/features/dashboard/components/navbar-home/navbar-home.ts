import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../../core/services/theme/theme'

@Component({
  selector: 'app-navbar-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar-home.html'
})
export class NavbarHome implements OnInit {
  Meses: number = 6;
  DataStart: Date = new Date('2025-05-02');

  percentage: number = 0;
  displayText: string = '';
  monthsElapsed: number = 0;

  // 👇 control de tema
  isDarkTheme = true;

  constructor(private themeService: ThemeService) {}

  ngOnInit() {
    this.calculateProgress();

    // 🔹 cargar el tema guardado en localStorage
    this.themeService.loadTheme();
    this.isDarkTheme = !document.body.classList.contains('Clear-theme'); 
  }

  // -----------------------------
  // 📊 Lógica de progreso
  // -----------------------------
  private calculateProgress() {
    if (!this.DataStart) {
      this.percentage = 0;
      this.displayText = 'Sin fecha de inicio';
      return;
    }

    this.monthsElapsed = this.calculateMonthsFromStart(this.DataStart);
    this.percentage = Math.min(Math.round((this.monthsElapsed / this.Meses) * 100), 100);
    this.displayText = `${this.monthsElapsed.toFixed(1)} de ${this.Meses} meses`;
  }

  private calculateMonthsFromStart(startDate: Date): number {
    const now = new Date();
    const diffTime = now.getTime() - startDate.getTime();
    if (diffTime < 0) return 0;

    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays / 30.44;
  }

  get isComplete(): boolean {
    return this.percentage >= 100;
  }

  get timeInfo(): string {
    const days = Math.floor(this.monthsElapsed * 30.44);
    return `${days}`;
  }

  // -----------------------------
  // 🌙☀️ Cambio de tema
  // -----------------------------
  toggleTheme() {
    this.themeService.toggleTheme(); 
    this.isDarkTheme = !document.body.classList.contains('Clear-theme');
  }
}