import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MaintenancesService } from '../../../services/maintenances.service';
import { BusService } from '../../../services/bus.service';
import { MaintenanceI } from '../../../models/maintenances';

@Component({
  selector: 'app-maintenance-update',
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
  buses: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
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

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadBuses();
    this.loadMaintenance();
  }

  loadBuses() {
    this.busService.getAll().subscribe({
      next: (data: any[]) => {
        this.buses = data.map(b => ({
          label: `${b.plate} (Cap: ${b.capacity})`,
          value: b.id
        }));
      }
    });
  }

  loadMaintenance() {
    if (!this.id) return;

    this.loading = true;

    this.svc.getById(this.id).subscribe({
      next: (m) => {
        this.form.patchValue({
          type: m.type,
          date: m.date,
          hour: m.hour,
          bus_id: m.bus.id
        });
        this.loading = false;
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al cargar el mantenimiento' });
        this.loading = false;
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete los campos requeridos' });
      return;
    }

    this.loading = true;

    const payload: Partial<MaintenanceI> = this.form.value;

    this.svc.update(this.id, payload).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Mantenimiento actualizado correctamente' });
        this.router.navigate(['/maintenances']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al actualizar el mantenimiento' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/maintenances']);
  }
}

