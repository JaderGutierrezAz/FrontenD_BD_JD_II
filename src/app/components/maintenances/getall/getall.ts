import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';

import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { MaintenancesService } from '../../../services/maintenances.service';
import { MaintenanceResponseI } from '../../../models/maintenances';

@Component({
  selector: 'app-maintenances-getall',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class GetallComponent implements OnInit, OnDestroy {

  maintenances: MaintenanceResponseI[] = [];
  loading = false;

  private sub = new Subscription();

  constructor(
    private svc: MaintenancesService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(this.svc.maintenances$.subscribe(d => this.maintenances = d));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: d => {
        this.maintenances = d;
        this.loading = false;
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los mantenimientos'
        });
        this.loading = false;
      }
    });
  }

  confirmDelete(item: MaintenanceResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar el mantenimiento de tipo "${item.type}"?`,
      accept: () => this.delete(item.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () =>
        this.msg.add({
          severity: 'success',
          summary: 'Eliminado correctamente'
        }),
      error: () =>
        this.msg.add({
          severity: 'error',
          summary: 'Error al eliminar'
        })
    });
  }
}

