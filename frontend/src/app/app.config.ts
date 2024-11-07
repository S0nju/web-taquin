import { ApplicationConfig, importProvidersFrom, provideExperimentalZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {interactoTreeUndoProviders} from 'interacto-angular';
import {HttpClient, provideHttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideExperimentalZonelessChangeDetection(),
    importProvidersFrom(BrowserAnimationsModule, HttpClient),
    interactoTreeUndoProviders(true),
    provideHttpClient(),
  ]
};
