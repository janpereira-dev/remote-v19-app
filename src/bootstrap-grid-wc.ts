import { createApplication } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { provideAnimations } from '@angular/platform-browser/animations';
import { GridComponent } from './app/grid.component';
// AG Grid: registrar módulos también aquí para cuando se cargue como web component dentro de otra app
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);

const start = () =>
  createApplication({
    providers: [
      provideAnimations(),
      provideZoneChangeDetection({ eventCoalescing: true }),
    ],
  })
    .then((appRef) => {
      const el = createCustomElement(GridComponent, {
        injector: appRef.injector,
      });
      const tag = 'remote-v19-grid';
      if (!customElements.get(tag)) customElements.define(tag, el);
    })
    .catch((err) => console.error(err));

const zoneRoot: any = (globalThis as any).Zone?.root;
zoneRoot ? zoneRoot.run(start) : start();
