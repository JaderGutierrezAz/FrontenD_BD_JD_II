// src/app/components/attendances/create/create.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AttendancesService } from '../../../services/attendance.service';
import { RouteService } from '../../../services/route.service';
import { StudentService } from '../../../services/student.service';

import { AttendanceI } from '../../../models/attendance';

@Component({
  selector: 'app-attendances-create',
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
  students: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: AttendancesService,
    private routeService: RouteService,
    private studentService: StudentService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      date: ['', Validators.required],
      presence: [false, Validators.required],
      route_id: [null, Validators.required],
      student_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRoutes();
    this.loadStudents();
  }

  // 🔥 Cargar rutas (paginado)
  loadRoutes() {
    this.routeService.getAll().subscribe({
      next: (res: any) => {
        const items = res?.results ?? [];
        this.routes = items.map((r: any) => ({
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

  // 🔥 CORREGIDO: Carga correcta de estudiantes (paginado)
  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (res: any) => {
        const items = res?.results ?? [];  // <-- antes se intentaba mapear data[]
        if (items.length === 0) {
          this.ms.add({
            severity: 'info',
            summary: 'Atención',
            detail: 'No hay estudiantes disponibles'
          });
        }

        this.students = items.map((s: any) => ({
          label: `${s.name} (Grado: ${s.grade})`,
          value: s.id
        }));
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los estudiantes'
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

    const body: AttendanceI = {
      date: this.form.value.date,
      presence: this.form.value.presence,
      route_id: this.form.value.route_id,
      student_id: this.form.value.student_id
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Asistencia creada correctamente' });
        setTimeout(() => this.router.navigate(['/attendances']), 700);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al crear la asistencia' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/attendances']);
  }
}


