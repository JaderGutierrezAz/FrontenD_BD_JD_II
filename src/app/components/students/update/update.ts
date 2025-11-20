import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { StudentService } from '../../../services/student.service';
import { GuardianService } from '../../../services/guardian.service';

@Component({
  selector: 'app-students-update',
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
  styleUrls: ['./update.css'],
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {

  form!: FormGroup;
  guardians: any[] = [];
  id!: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private guardianService: GuardianService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      name: ['', Validators.required],
      grade: ['', Validators.required],
      address: ['', Validators.required],
      guardian_id: [null, Validators.required]
    });

    // Cargar acudientes
    this.guardianService.getAll().subscribe(data => {
      this.guardians = data.map((g: any) => ({
        label: `${g.name} (${g.relationship})`,
        value: g.id
      }));
    });

    // Cargar estudiante
    this.studentService.getById(this.id).subscribe(student => {
      this.form.patchValue({
        name: student.name,
        grade: student.grade,
        address: student.address,
        guardian_id: student.guardian_id ?? null
      });
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    this.studentService.update(this.id, this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Actualizado',
          detail: 'Estudiante actualizado correctamente'
        });
        setTimeout(() => this.router.navigate(['/students']), 700);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar el estudiante'
        });
      }
    });
  }

  cancelar() {  
    this.router.navigate(['/students']);
  }
}

