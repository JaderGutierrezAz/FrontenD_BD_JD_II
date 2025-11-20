import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Tema claro: LARA (PrimeUIX para PrimeNG 20)
import '@primeuix/themes/lara';
import '@primeuix/themes/tokens';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    ...(appConfig?.providers ?? [])
  ]
}).catch(err => console.error(err));


