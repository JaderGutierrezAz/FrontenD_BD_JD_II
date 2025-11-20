import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService,MessageService } from 'primeng/api';

import { RouteService } from '../../../services/route.service';
import { RouteResponseI } from '../../../models/route';

@Component({
  selector: 'app-routes-getall',
  standalone: true,
  templateUrl: './getall.html',
  styleUrls: ['./getall.css'],
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast
  ],
  providers: [ConfirmationService,MessageService]
})
export class Getall {
  
  private routesService = inject(RouteService);
  private toast = inject(MessageService);
  private router = inject(Router);

  routes: RouteResponseI[] = [];
  loading = false;

  ngOnInit() {
    this.loadRoutes();
  }

  loadRoutes() {
    this.loading = true;

    this.routesService.getAll().subscribe({
      next: (res) => {
        console.log("API RESPONSE:", res);
        this.routes = res.results;  // ✔️ Ahora sí existe
      },
      error: () => {
        this.toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las rutas'
        });
      },
      complete: () => this.loading = false
    });
  }

  goCreate() {
    this.router.navigate(['/routes/new']);
  }

  goEdit(id: number) {
    this.router.navigate(['/routes/edit', id]);
  }

  goDelete(id: number) {
    if (!confirm('¿Seguro que desea eliminar esta ruta?')) return;

    this.routesService.delete(id).subscribe({
      next: () => {
        this.toast.add({
          severity: 'success',
          summary: 'Eliminada',
          detail: 'La ruta fue eliminada correctamente'
        });

        this.loadRoutes();
      },
      error: () => {
        this.toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo eliminar la ruta'
        });
      }
    });
  }

}




