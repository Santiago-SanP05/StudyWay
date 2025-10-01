import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private clearThemeClass = 'Clear-theme';

  toggleTheme(): void {
    const body = document.body;
    if (body.classList.contains(this.clearThemeClass)) {
      body.classList.remove(this.clearThemeClass);
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.add(this.clearThemeClass);
      localStorage.setItem('theme', 'clear');
    }
  }

  loadTheme(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'clear') {
      document.body.classList.add(this.clearThemeClass);
    }
  }
}
