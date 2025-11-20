import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { RouteAssignmentService } from '../../../services/route-assignment.service';
import { StudentService } from '../../../services/student.service';
import { RouteService } from '../../../services/route.service';

import { RouteAssignmentI } from '../../../models/route-assignment';
import { StudentResponseI } from '../../../models/student';
import { RouteResponseI } from '../../../models/route';

@Component({
  selector: 'app-route-assignments-create',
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

  loading = false;

  students: any[] = [];
  routes: any[] = [];

  form!: FormGroup;  // ← Declaración sin inicializar aún

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: RouteAssignmentService,
    private studentService: StudentService,
    private routeService: RouteService,
    private ms: MessageService
  ) {
    // 🔥 Aquí se inicializa el formulario (ya existe this.fb)
    this.form = this.fb.group({
      date: ['', Validators.required],
      student_id: [null as number | null, Validators.required],
      route_id: [null as number | null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStudents();
    this.loadRoutes();
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.students = data.results.map((s: StudentResponseI) => ({
          label: `${s.name} (${s.grade})`,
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

    const body: RouteAssignmentI = {
      date: this.form.value.date!,
      student_id: this.form.value.student_id!,
      route_id: this.form.value.route_id!
    };

    this.svc.create(body).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Asignación creada correctamente'
        });
        setTimeout(() => this.router.navigate(['/assignments']), 600);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error al crear la asignación'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/assignments']);
  }
}

