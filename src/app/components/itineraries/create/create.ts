import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ItinerariesService } from '../../../services/itineraries.service';
import { RouteService } from '../../../services/route.service';

import { ItineraryI } from '../../../models/itineraries';
import { RouteResponseI } from '../../../models/route';

@Component({
  selector: 'app-itineraries-create',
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

  form!: FormGroup;
  loading = false;

  routes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: ItinerariesService,
    private routeService: RouteService,
    private ms: MessageService
  ) {
    // Inicializamos el formulario
    this.form = this.fb.group({
      day: ['', Validators.required],
      hour: ['', Validators.required],
      route_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRoutes();
  }

  loadRoutes() {
    this.routeService.getAll().subscribe({
      next: (data) => {
        this.routes = data.results.map((r: RouteResponseI) => ({
          label: `${r.name} - Bus ${r.bus?.plate ?? ''}`,
          value: r.id
        }));
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las rutas'
        });
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Complete todos los campos requeridos'
      });
      return;
    }

    this.loading = true;

    const body: ItineraryI = {
      day: this.form.value.day!,
      hour: this.form.value.hour!,
      route_id: this.form.value.route_id!
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Itinerario creado correctamente'
        });

        setTimeout(() => this.router.navigate(['/itineraries']), 700);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error al crear el itinerario'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/itineraries']);
  }
}

