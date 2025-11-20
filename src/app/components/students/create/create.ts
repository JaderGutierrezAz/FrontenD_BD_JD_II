import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { StudentService } from '../../../services/student.service';
import { GuardianService } from '../../../services/guardian.service';

@Component({
  selector: 'app-students-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule
  ],
  templateUrl: './create.html',
  styleUrls: ['./create.css'],
  providers: [MessageService]
})
export class CreateComponent implements OnInit {

  form!: FormGroup;
  guardians: Array<{ id: number; name: string; relationship?: string }> = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private studentService: StudentService,
    private guardianService: GuardianService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      grade: ['', Validators.required],
      address: ['', Validators.required],
      guardian_id: [null, Validators.required]
    });

    this.guardianService.getAll().subscribe({
      next: (data) => {
        this.guardians = data; // espera [{id, name, relationship}, ...]
      },
      error: () => {
        this.guardians = [];
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Campos requeridos',
        detail: 'Complete el formulario.'
      });
      return;
    }

    this.studentService.create(this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Estudiante creado.'
        });
        setTimeout(() => this.router.navigate(['/students']), 600);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo crear el estudiante.'
        });
      }
    });
  }

  cancelar() {
    this.router.navigate(['/students']);
  }
}
