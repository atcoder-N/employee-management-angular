import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';   // 👈 add karo
import { App } from './app/app';
import { routes } from './app/app.routes';         // 👈 add karo

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideRouter(routes)   // 👈 MOST IMPORTANT
  ]
});