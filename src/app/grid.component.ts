import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, themeQuartz } from 'ag-grid-community';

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
    >
    </ag-grid-angular>
  `,
})
export class GridComponent {
  theme = themeQuartz;
  // Define row type for strong typing in ag-Grid
  cols: ColDef<CarRow>[] = [
    { field: 'make' },
    { field: 'model' },
    { field: 'price' },
  ];
  rows: CarRow[] = [
    { make: 'Toyota', model: 'Celica', price: 35000 },
    { make: 'Ford', model: 'Mondeo', price: 32000 },
    { make: 'Porsche', model: 'Boxster', price: 72000 },
  ];
}

interface CarRow {
  make: string;
  model: string;
  price: number;
}
