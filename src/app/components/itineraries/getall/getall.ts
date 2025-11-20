import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';

import { Subscription } from 'rxjs';
import { ItinerariesService } from '../../../services/itineraries.service';
import { ItineraryResponseI } from '../../../models/itineraries';

@Component({
  selector: 'app-itineraries-getall',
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

  itineraries: ItineraryResponseI[] = [];
  loading = false;

  private sub = new Subscription();

  constructor(
    private svc: ItinerariesService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
    this.sub.add(this.svc.items$.subscribe(data => this.itineraries = data));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: data => {
        this.itineraries = data;
        this.loading = false;
      },
      error: () => {
        this.msg.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los itinerarios'
        });
        this.loading = false;
      }
    });
  }

  confirmDelete(item: ItineraryResponseI) {
    this.confirm.confirm({
      message: `¿Eliminar el itinerario del ${item.day} a las ${item.hour}?`,
      accept: () => this.delete(item.id)
    });
  }

  delete(id: number) {
    this.svc.delete(id).subscribe({
      next: () => this.msg.add({
        severity: 'success',
        summary: 'Eliminado correctamente'
      }),
      error: () => this.msg.add({
        severity: 'error',
        summary: 'Error al eliminar'
      })
    });
  }

}

