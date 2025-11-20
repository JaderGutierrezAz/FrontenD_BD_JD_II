import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';

import { Subscription } from 'rxjs';
import { IncidentsService } from '../../../services/incidents.service';
import { IncidentResponseI } from '../../../models/incidents';

@Component({
  selector: 'app-incidents-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class GetallComponent implements OnInit, OnDestroy {

  incidents: IncidentResponseI[] = [];
  loading = false;

  private sub = new Subscription();

  constructor(
    private svc: IncidentsService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(
      this.svc.incidents$.subscribe(data => (this.incidents = data))
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;

    this.svc.getAll().subscribe({
      next: d => {
        this.incidents = d;
        this.loading = false;
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los incidentes'
        });
        this.loading = false;
      }
    });
  }

  confirmDelete(incident: IncidentResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar el incidente de severidad "${incident.severity}"?`,
      accept: () => this.delete(incident.id)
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

