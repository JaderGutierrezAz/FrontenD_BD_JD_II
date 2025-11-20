// src/app/app.ts
import { Component } from '@angular/core';
import { LayoutComponent } from './components/layout/layout/layout'; // ruta relativa que muestras en tu proyecto

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LayoutComponent],          // SOLO importamos el layout
  template: `<app-layout></app-layout>`, // renderiza el layout maestro
  styleUrls: ['./app.css']             // correcto: styleUrls (array)
})
export class App {
}


