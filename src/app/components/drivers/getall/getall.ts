import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { DriverService } from '../../../services/driver.service';
import { DriverResponseI } from '../../../models/driver';

@Component({
  selector: 'app-drivers-getall',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, Button, ConfirmDialog, Toast],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html'
})
export class GetallComponent implements OnInit, OnDestroy {
  drivers: DriverResponseI[] = [];
  loading = false;
  private sub = new Subscription();

  constructor(
    private svc: DriverService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit() {
    this.load();
    this.sub.add(this.svc.drivers$.subscribe(d => this.drivers = d));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: d => { this.drivers = d; this.loading = false; },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los conductores' });
        this.loading = false;
      }
    });
  }

  confirmDelete(driver: DriverResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar al conductor ${driver.name}?`,
      accept: () => this.delete(driver.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => this.msg.add({ severity: 'success', summary: 'Eliminado correctamente' }),
      error: () => this.msg.add({ severity: 'error', summary: 'Error al eliminar' })
    });
  }
}

