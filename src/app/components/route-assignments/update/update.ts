import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { StudentService } from '../../../services/student.service';
import { RouteService } from '../../../services/route.service';
import { RouteAssignmentService } from '../../../services/route-assignment.service';

import { StudentResponseI } from '../../../models/student';
import { RouteResponseI } from '../../../models/route';
import { RouteAssignmentI, RouteAssignmentResponseI } from '../../../models/route-assignment';

@Component({
  selector: 'app-route-assignments-update',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    Select,
    ToastModule
  ],
  templateUrl: './update.html',
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {

  id = 0;
  loading = false;

  students: any[] = [];
  routes: any[] = [];

  form: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private routeService: RouteService,
    private svc: RouteAssignmentService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      date: ['', Validators.required],
      student_id: [null as number | null, Validators.required],
      route_id: [null as number | null, Validators.required]
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.loadStudents();
    this.loadRoutes();

    if (this.id) {
      this.loadAssignment();
    }
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (data) => {
        this.students = data.results.map((s: StudentResponseI) => ({
          label: `${s.name} - ${s.grade}`,
          value: s.id
        }));
      }
    });
  }

  loadRoutes() {
    this.routeService.getAll().subscribe({
      next: (data) => {
        this.routes = data.results.map((r: RouteResponseI) => ({
          label: `${r.name}`,
          value: r.id
        }));
      }
    });
  }

  loadAssignment() {
    this.loading = true;

    this.svc.getById(this.id).subscribe({
      next: (asg: RouteAssignmentResponseI) => {
        this.form.patchValue({
          date: asg.date,
          student_id: asg.student.id,
          route_id: asg.route.id
        });

        this.loading = false;
      },
      error: () => {
        this.ms.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la asignación'
        });
        this.loading = false;
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete todos los campos' });
      return;
    }

    this.loading = true;

    const body: Partial<RouteAssignmentI> = {
      date: this.form.value.date,
      student_id: this.form.value.student_id,
      route_id: this.form.value.route_id
    };

    this.svc.update(this.id, body).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Asignación actualizada' });
        this.router.navigate(['/assignments']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al actualizar' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/assignments']);
  }
}
