import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ItinerariesService } from '../../../services/itineraries.service';
import { RouteService } from '../../../services/route.service';

import { ItineraryI, ItineraryResponseI } from '../../../models/itineraries';
import { RouteResponseI } from '../../../models/route';

@Component({
  selector: 'app-itineraries-update',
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
  form!: FormGroup;
  loading = false;

  routes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: ItinerariesService,
    private routeService: RouteService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      day: ['', Validators.required],
      hour: ['', Validators.required],
      route_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadRoutes();
    this.loadData();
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

  loadData() {
    if (!this.id) return;

    this.loading = true;

    this.svc.getOne(this.id).subscribe({
      next: (item: ItineraryResponseI) => {
        this.form.patchValue({
          day: item.day,
          hour: item.hour,
          route_id: item.route.id
        });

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

    this.svc.update(this.id, body).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Itinerario actualizado correctamente'
        });

        setTimeout(() => this.router.navigate(['/itineraries']), 700);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error al actualizar el itinerario'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/itineraries']);
  }
}

