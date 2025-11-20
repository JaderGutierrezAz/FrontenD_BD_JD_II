import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { PanelMenuModule } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [CommonModule, PanelMenuModule],
  templateUrl: './aside.html',
  styleUrls: ['./aside.css']
})
export class Aside {
  items: MenuItem[] = [];

  ngOnInit() {
    this.items = [
      { label: 'Inicio', icon: 'pi pi-fw pi-home', routerLink: ['/'] },

      {
        label: 'Usuarios',
        icon: 'pi pi-fw pi-users',
        items: [
          { label: 'Estudiantes', routerLink: ['/students'] },
          { label: 'Acudientes', routerLink: ['/guardians'] },
          { label: 'Conductores', routerLink: ['/drivers'] },
        ]
      },
      {
        label: 'Rutas y Transporte',
        icon: 'pi pi-fw pi-map',
        items: [
          { label: 'Rutas', routerLink: ['/routes'] },
          { label: 'Buses', routerLink: ['/buses'] },
          { label: 'Paradas', routerLink: ['/stops'] },
          { label: 'Itinerarios', routerLink: ['/itineraries'] },
        ]
      },
      {
        label: 'Asignaciones y Asistencias',
        icon: 'pi pi-fw pi-list-check',
        items: [
          { label: 'Asignaciones', routerLink: ['/assignments'] },
          { label: 'Asistencias', routerLink: ['/attendances'] },
        ]
      },
      {
        label: 'Operaciones y Seguridad',
        icon: 'pi pi-fw pi-cog',
        items: [
          { label: 'Mantenimientos', routerLink: ['/maintenances'] },
          { label: 'Incidentes', routerLink: ['/incidents'] },
        ]
      },
      
    ];
  }
}
