import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { NgCircleProgressModule } from 'ng-circle-progress';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // Configuración de ng-circle-progress
    importProvidersFrom(
      NgCircleProgressModule.forRoot({
        // Configuración global por defecto
        radius: 80,
        space: -10,
        outerStrokeWidth: 12,
        innerStrokeWidth: 6,
        outerStrokeColor: "#4f46e5",
        innerStrokeColor: "#e5e7eb",
        animationDuration: 600,
        animation: true,
        responsive: true,
        renderOnClick: false
      })
    )
  ]
};