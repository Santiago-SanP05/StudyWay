import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { NgCircleProgressModule } from 'ng-circle-progress';
import { MarkdownModule } from 'ngx-markdown'; // 👈 aquí
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // Configuración global de ng-circle-progress
    importProvidersFrom(
      NgCircleProgressModule.forRoot({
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
    ),
    // Configuración global de Markdown
    importProvidersFrom(MarkdownModule.forRoot())
  ]
};
