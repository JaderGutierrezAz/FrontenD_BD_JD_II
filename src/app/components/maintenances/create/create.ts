import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MaintenancesService } from '../../../services/maintenances.service';
import { BusService } from '../../../services/bus.service';
import { MaintenanceI } from '../../../models/maintenances';

@Component({
  selector: 'app-maintenance-create',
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
export class CreateComponent implements OnInit {

  form: any;
  loading = false;

  buses: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: MaintenancesService,
    private busService: BusService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      type: ['', Validators.required],
      date: ['', Validators.required],
      hour: ['', Validators.required],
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
          label: `${b.plate} (Cap: ${b.capacity})`,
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
      this.ms.add({ severity: 'warn', summary: 'Complete todos los campos requeridos' });
      return;
    }

    this.loading = true;

    const body: MaintenanceI = {
      type: this.form.value.type,
      date: this.form.value.date,
      hour: this.form.value.hour,
      bus_id: this.form.value.bus_id
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Mantenimiento registrado correctamente' });
        setTimeout(() => this.router.navigate(['/maintenances']), 700);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al registrar el mantenimiento' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/maintenances']);
  }
}

