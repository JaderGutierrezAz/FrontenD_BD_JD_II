import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ItinerariesService } from '../../../services/itineraries.service';
import { ItineraryResponseI } from '../../../models/itineraries';

@Component({
  selector: 'app-itineraries-delete',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    ToastModule
  ],
  templateUrl: './delete.html',
  providers: [MessageService]
})
export class Delete {

  id = 0;
  item?: ItineraryResponseI;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private svc: ItinerariesService,
    private ms: MessageService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.loadItem();
    }
  }

  loadItem() {
    this.loading = true;
    this.svc.getOne(this.id).subscribe({
      next: (data) => {
        this.item = data;
        this.loading = false;
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar el itinerario'
        });
        this.loading = false;
      }
    });
  }

  confirmDelete() {
    if (!this.id) return;

    this.svc.delete(this.id).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Itinerario eliminado correctamente'
        });
        setTimeout(() => this.router.navigate(['/itineraries']), 600);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error al eliminar el itinerario'
        });
      }
    });
  }

  cancel() {
    this.router.navigate(['/itineraries']);
  }
}

