import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';

import { MessageService } from 'primeng/api';

import { AttendancesService } from '../../../services/attendance.service';
import { StudentService } from '../../../services/student.service';
import { RouteService } from '../../../services/route.service';

@Component({
  selector: 'app-attendances-update',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
    SelectModule,
    CheckboxModule
  ],
  templateUrl: './update.html',
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {

  id = 0;
  loading = false;

  routes: any[] = [];
  students: any[] = [];

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private attendanceService: AttendancesService,   // ✔ CORREGIDO
    private studentService: StudentService,
    private routeService: RouteService,
    private ms: MessageService
  ) {
    // ✔ AHORA EL FORM SE CREA AQUÍ (NO antes del constructor)
    this.form = this.fb.group({
      date: ['', Validators.required],
      presence: [false, Validators.required],
      route_id: [null, Validators.required],
      student_id: [null, Validators.required]
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadRoutes();
    this.loadStudents();
    this.loadAttendance();
  }

  loadRoutes() {
    this.routeService.getAll().subscribe({
      next: res => {
        this.routes = res.results.map(r => ({
          label: r.name,
          value: r.id
        }));
      },
      error: () =>
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las rutas'
        })
    });
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: res => {
        this.students = res.results.map(s => ({
          label: s.name,
          value: s.id
        }));
      },
      error: () =>
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los estudiantes'
        })
    });
  }

  loadAttendance() {
    if (!this.id) return;

    this.loading = true;

    this.attendanceService.getById(this.id).subscribe({
      next: (att: any) => {     // ✔ TIPADO CORREGIDO
        this.form.patchValue({
          date: att.date,
          presence: att.presence,
          route_id: att.route.id,
          student_id: att.student.id
        });
        this.loading = false;
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la asistencia'
        });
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

    this.attendanceService.update(this.id, this.form.value).subscribe({
      next: () => {
        this.ms.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Asistencia actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/attendances']), 700);
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar'
        });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/attendances']);
  }
}


