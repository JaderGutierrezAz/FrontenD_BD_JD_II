import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { IncidentsService } from '../../../services/incidents.service';
import { BusService } from '../../../services/bus.service';
import { IncidentResponseI } from '../../../models/incidents';

@Component({
  selector: 'app-incidents-update',
  standalone: true,
  templateUrl: './update.html',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {

  id = 0;
  loading = false;

  buses: any[] = [];
  severities = [
    { label: 'Leve', value: 'Leve' },
    { label: 'Moderado', value: 'Moderado' },
    { label: 'Grave', value: 'Grave' }
  ];

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private incidentService: IncidentsService,
    private busService: BusService,
    private ms: MessageService
  ) {

    // 🔥 Se inicializa AQUÍ, luego de inyectar fb (corrige el error TS2729)
    this.form = this.fb.group({
      date: this.fb.control<string>('', Validators.required),
      hour: this.fb.control<string>('', Validators.required),
      severity: this.fb.control<string>('', Validators.required),
      bus_id: this.fb.control<number | null>(null, Validators.required)   // CORRECTO
    });
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadBuses();
    this.loadIncident();
  }

  loadBuses() {
    this.busService.getAll().subscribe({
      next: data => {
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

  loadIncident() {
    if (!this.id) return;

    this.loading = true;

    this.incidentService.getById(this.id).subscribe({
      next: (inc: IncidentResponseI) => {

        // 🔥 PatchValue perfectamente tipado
        this.form.patchValue({
          date: inc.date,
          hour: inc.hour,
          severity: inc.severity,
          bus_id: inc.bus.id  // ahora es number | null → válido
        });

        this.loading = false;
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al cargar el incidente' });
        this.loading = false;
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

    // 🔥 Se garantiza el tipo correcto para IncidentI
    const body = this.form.value;

    this.incidentService.update(this.id, body).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Incidente actualizado',
          detail: 'El incidente fue modificado correctamente'
        });
        this.router.navigate(['/incidents']);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el incidente'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/incidents']);
  }
}


