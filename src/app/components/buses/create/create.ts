import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { BusService } from '../../../services/bus.service';
import { DriverService } from '../../../services/driver.service';
import { BusI } from '../../../models/bus';

@Component({
  selector: 'app-buses-create',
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

  drivers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: BusService,
    private driverService: DriverService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      capacity: [0, [Validators.required, Validators.min(1)]],
      plate: ['', Validators.required],
      driver_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadDrivers();
  }

  loadDrivers() {
    this.driverService.getAll().subscribe({
      next: (data: any[]) => {
        this.drivers = data.map(d => ({
          label: `${d.name} (${d.license})`,
          value: d.id
        }));
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los conductores'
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

    const body: BusI = {
      capacity: this.form.value.capacity,
      plate: this.form.value.plate,
      driver_id: this.form.value.driver_id
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Bus creado correctamente' });
        setTimeout(() => this.router.navigate(['/buses']), 700);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al crear el bus' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/buses']);
  }
}

