// src/app/components/stops/getall/getall.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { StopsService } from '../../../services/stops.service';
import { StopResponseI } from '../../../models/stops';

@Component({
  selector: 'app-stops-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class GetallComponent implements OnInit, OnDestroy {
  
  stops: StopResponseI[] = [];
  loading = false;
  private sub = new Subscription();

  constructor(
    private svc: StopsService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(this.svc.stops$.subscribe(d => this.stops = d));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: d => { 
        this.stops = d; 
        this.loading = false; 
      },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las paradas' });
        this.loading = false;
      }
    });
  }

  confirmDelete(stop: StopResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar la parada "${stop.name}"?`,
      accept: () => this.delete(stop.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => this.msg.add({ severity: 'success', summary: 'Eliminada correctamente' }),
      error: () => this.msg.add({ severity: 'error', summary: 'Error al eliminar' })
    });
  }
}

