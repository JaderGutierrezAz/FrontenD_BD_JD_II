import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Select } from 'primeng/select';

import { RouteService } from '../../../services/route.service';
import { BusService } from '../../../services/bus.service';
import { RouteUpdateI } from '../../../models/route';

@Component({
  selector: 'app-routes-update',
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
  loading = false;
  form: any;

  buses: any[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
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
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // 1️⃣ Cargar buses disponibles
    this.busService.getAll().subscribe({
      next: data => {
        this.buses = data.map(b => ({
          label: `${b.plate} - Cap: ${b.capacity}`,
          value: b.id
        }));
      }
    });

    // 2️⃣ Cargar los datos de la ruta
    if (this.id) {
      this.loading = true;
      this.routeService.getById(this.id).subscribe({
        next: (route) => {
          this.form.patchValue({
            name: route.name,
            bus_id: route.bus.id
          });

          this.loading = false;
        },
        error: () => {
          this.ms.add({ severity: 'error', summary: 'Error al cargar la ruta' });
          this.loading = false;
        }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete los campos requeridos' });
      return;
    }

    this.loading = true;

    const body: RouteUpdateI = {
      name: this.form.value.name,
      bus_id: this.form.value.bus_id
    };

    this.routeService.update(this.id, body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Ruta actualizada correctamente' });
        this.router.navigate(['/routes']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al actualizar la ruta' });
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/routes']);
  }
}

