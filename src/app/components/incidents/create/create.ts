import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { IncidentsService } from '../../../services/incidents.service';
import { BusService } from '../../../services/bus.service';
import { IncidentI } from '../../../models/incidents';

@Component({
  selector: 'app-incidents-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './create.html',
  providers: [MessageService]
})
export class CreateComponent implements OnInit {

  form: any;
  loading = false;

  buses: any[] = [];
  severities = [
    { label: 'Leve', value: 'Leve' },
    { label: 'Moderado', value: 'Moderado' },
    { label: 'Grave', value: 'Grave' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private incidentService: IncidentsService,
    private busService: BusService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      date: ['', Validators.required],
      hour: ['', Validators.required],
      severity: ['', Validators.required],
      bus_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadBuses();
  }

  loadBuses() {
    this.busService.getAll().subscribe({
      next: (data) => {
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
      this.ms.add({
        severity: 'warn',
        summary: 'Formulario incompleto',
        detail: 'Complete todos los campos requeridos'
      });
      return;
    }

    this.loading = true;

    const payload: IncidentI = {
      date: this.form.value.date,
      hour: this.form.value.hour,
      severity: this.form.value.severity,
      bus_id: this.form.value.bus_id
    };

    this.incidentService.create(payload).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Incidente registrado',
          detail: 'El incidente fue creado correctamente'
        });

        setTimeout(() => this.router.navigate(['/incidents']), 700);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el incidente'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/incidents']);
  }
}

