import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { BusService } from '../../../services/bus.service';
import { BusResponseI } from '../../../models/bus';

@Component({
  selector: 'app-buses-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class GetallComponent implements OnInit, OnDestroy {
  buses: BusResponseI[] = [];
  loading = false;
  private sub = new Subscription();

  constructor(
    private svc: BusService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(this.svc.buses$.subscribe(d => this.buses = d));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: d => { this.buses = d; this.loading = false; },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los buses' });
        this.loading = false;
      }
    });
  }

  confirmDelete(bus: BusResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar el bus con placa ${bus.plate}?`,
      accept: () => this.delete(bus.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => this.msg.add({ severity: 'success', summary: 'Eliminado correctamente' }),
      error: () => this.msg.add({ severity: 'error', summary: 'Error al eliminar' })
    });
  }
}



