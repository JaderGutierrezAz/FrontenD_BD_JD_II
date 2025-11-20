import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { RouteService } from '../../../services/route.service';
import { BusService } from '../../../services/bus.service';

import { RouteI } from '../../../models/route';

@Component({
  selector: 'app-routes-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule,
  ],
  templateUrl: './create.html',
  providers: [MessageService]
})
export class Create {

  form: any;
  loading = false;

  buses: any[] = []; // para el p-select

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private routeService: RouteService,
    private busService: BusService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      bus_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadBuses();
  }

  loadBuses() {
    this.busService.getAll().subscribe({
      next: (data: any[]) => {
        this.buses = data.map(b => ({
          label: b.plate + ' (Cap: ' + b.capacity + ')',
          value: b.id
        }));
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los buses'
        });
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({
        severity: 'warn',
        summary: 'Campos incompletos',
        detail: 'Complete todos los campos requeridos.'
      });
      return;
    }

    this.loading = true;

    const body: RouteI = {
      name: this.form.value.name,
      bus_id: this.form.value.bus_id
    };

    this.routeService.create(body).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Ruta creada correctamente'
        });

        setTimeout(() => this.router.navigate(['/routes']), 700);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear la ruta'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/routes']);
  }
}

