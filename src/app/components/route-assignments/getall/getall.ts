import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';

import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { RouteAssignmentService } from '../../../services/route-assignment.service';
import { RouteAssignmentResponseI } from '../../../models/route-assignment';

@Component({
  selector: 'app-route-assignments-getall',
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

  assignments: RouteAssignmentResponseI[] = [];
  loading = false;

  private sub = new Subscription();

  constructor(
    private svc: RouteAssignmentService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
    this.sub.add(
      this.svc.items$.subscribe(d => this.assignments = d)
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;

    this.svc.getAll().subscribe({
      next: data => {
        this.assignments = data;
        this.loading = false;
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las asignaciones de ruta'
        });
        this.loading = false;
      }
    });
  }

  confirmDelete(item: RouteAssignmentResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar asignación de ${item.student.name} en la ruta ${item.route.name}?`,
      accept: () => this.delete(item.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => {
        this.msg.add({
          severity: 'success',
          summary: 'Eliminado correctamente'
        });
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error al eliminar'
        });
      }
    });
  }
}
