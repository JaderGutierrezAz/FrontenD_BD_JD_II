import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { StopsService } from '../../../services/stops.service';
import { RouteService } from '../../../services/route.service';
import { StopI } from '../../../models/stops';

@Component({
  selector: 'app-stops-create',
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

  routes: any[] = [];

  constructor(
    private fb: FormBuilder,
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

  ngOnInit(): void {
    this.loadRoutes();
  }

  // 🔥 CORREGIDO → manejar paginado correctamente
  loadRoutes() {
    this.routeService.getAll().subscribe({
      next: (res: any) => {
        // res.results es el array real
        this.routes = res.results.map((r: any) => ({
          label: `${r.name} (Bus: ${r.bus.plate})`,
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
      this.ms.add({ severity: 'warn', summary: 'Complete todos los campos requeridos' });
      return;
    }

    this.loading = true;

    const body: StopI = {
      name: this.form.value.name,
      address: this.form.value.address,
      route_id: this.form.value.route_id
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Parada creada correctamente' });
        setTimeout(() => this.router.navigate(['/stops']), 700);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al crear la parada' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/stops']);
  }
}


