import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { StopsService } from '../../../services/stops.service';
import { RouteService } from '../../../services/route.service';
import { StopI } from '../../../models/stops';

@Component({
  selector: 'app-stops-update',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update.html',
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {

  id = 0;
  form: any;
  loading = false;
  routes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: StopsService,
    private routeService: RouteService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      route_id: [null, Validators.required]
    });
  }

  ngOnInit() {
    // Obtener ID de la parada
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // 1️⃣ Cargar rutas
    this.routeService.getAll().subscribe({
      next: (res: any) => {
        this.routes = res.results.map((r: any) => ({
          label: `${r.name} (Bus: ${r.bus.plate})`,
          value: r.id
        }));
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al cargar rutas' });
      }
    });

    // 2️⃣ Cargar datos de la parada
    if (this.id) {
      this.loading = true;
      this.svc.getById(this.id).subscribe({
        next: stop => {
          this.form.patchValue({
            name: stop.name,
            address: stop.address,
            route_id: stop.route.id
          });
          this.loading = false;
        },
        error: () => {
          this.ms.add({ severity: 'error', summary: 'Error al cargar la parada' });
          this.loading = false;
        }
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete los campos requeridos' });
      return;
    }

    this.loading = true;

    this.svc.update(this.id, this.form.value as Partial<StopI>).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Parada actualizada correctamente' });
        this.router.navigate(['/stops']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al actualizar la parada' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/stops']);
  }
}

