import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
// AG Grid: registrar módulos comunitarios para evitar el error #272
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);
// Ensure the custom element is registered in dev build and included in TS program
import './bootstrap-grid-wc';

bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);
