import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { DriverService } from '../../../services/driver.service';
import { DriverI } from '../../../models/driver';

@Component({
  selector: 'app-drivers-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './create.html',
  providers: [MessageService]
})
export class CreateComponent {
  form;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: DriverService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      license: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Campos obligatorios' });
      return;
    }

    this.loading = true;

    this.svc.create(this.form.value as DriverI).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Conductor creado' });
        this.router.navigate(['/drivers']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error al crear' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/drivers']);
  }
}


