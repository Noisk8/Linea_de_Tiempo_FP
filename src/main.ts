import { bootstrapApplication } from '@angular/platform-browser';
import * as Sentry from '@sentry/browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Temps: error tracking + tracing + sesiones (release health) vía protocolo Sentry.
// El DSN es una clave pública — es seguro incluirlo en el bundle del navegador.
Sentry.init({
  dsn: 'https://988fd08b78021a19563e2cece633f67445eabf4b3d0625defb8ba7dd9cc865c3@console.127-0-0-1.sslip.io/2',
  environment: 'production',
  tracesSampleRate: 1.0,
  integrations: [Sentry.browserTracingIntegration()],
});

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));