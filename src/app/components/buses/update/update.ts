import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';

import { BusService } from '../../../services/bus.service';
import { DriverService } from '../../../services/driver.service';
import { BusI } from '../../../models/bus';

@Component({
  selector: 'app-buses-update',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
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
  drivers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: BusService,
    private driverService: DriverService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      plate: ['', Validators.required],
      capacity: [0, [Validators.required, Validators.min(1)]],
      driver_id: [null, Validators.required]
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // 1️⃣ Cargar conductores
    this.driverService.getAll().subscribe({
      next: data => {
        this.drivers = data.map(d => ({
          label: d.name,
          value: d.id
        }));
      }
    });

    // 2️⃣ Cargar datos del bus
    if (this.id) {
      this.loading = true;
      this.svc.getById(this.id).subscribe({
        next: bus => {
          this.form.patchValue({
            plate: bus.plate,
            capacity: bus.capacity,
            driver_id: bus.driver_id ?? null
          });
          this.loading = false;
        },
        error: () => {
          this.ms.add({ severity: 'error', summary: 'Error al cargar el bus' });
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

    this.svc.update(this.id, this.form.value as Partial<BusI>).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Bus actualizado correctamente' });
        this.router.navigate(['/buses']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al actualizar el bus' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/buses']);
  }
}


