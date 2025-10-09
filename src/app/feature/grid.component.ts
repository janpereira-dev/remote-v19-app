import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { themeQuartz } from 'ag-grid-community';
import { CAR_COLUMNS, CAR_ROWS } from './carrow.mock';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule, AgGridAngular],
  template: `
    <h2>Table AgGridAngular V19</h2>
    <ag-grid-angular
      style="width:100%;height:400px;display:block"
      [rowData]="rows"
      [columnDefs]="cols"
      [theme]="theme"
    ></ag-grid-angular>
  `,
})
export class GridComponent {
  theme = themeQuartz;
  cols = CAR_COLUMNS;
  rows = CAR_ROWS; // NOTE: dataset truncado en mock (agrega resto si es necesario)
}
