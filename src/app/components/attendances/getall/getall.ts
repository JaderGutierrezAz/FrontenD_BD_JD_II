// src/app/components/attendances/getall/getall.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';

import { Subscription } from 'rxjs';

import { AttendancesService } from '../../../services/attendance.service';
import { AttendanceResponseI } from '../../../models/attendance';

@Component({
  selector: 'app-attendances-getall',
  standalone: true,
  templateUrl: './getall.html',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast
  ],
  providers: [ConfirmationService, MessageService]
})
export class GetallComponent implements OnInit, OnDestroy {

  attendances: AttendanceResponseI[] = [];
  loading = false;
  private sub = new Subscription();

  constructor(
    private svc: AttendancesService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(this.svc.attendances$.subscribe(d => this.attendances = d));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;

    this.svc.getAll().subscribe({
      next: (d) => { this.attendances = d; this.loading = false; },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las asistencias' });
        this.loading = false;
      }
    });
  }

  confirmDelete(a: AttendanceResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar asistencia del estudiante ${a.student.name}?`,
      accept: () => this.delete(a.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => this.msg.add({ severity: 'success', summary: 'Eliminado correctamente' }),
      error: () => this.msg.add({ severity: 'error', summary: 'Error al eliminar' })
    });
  }
}

