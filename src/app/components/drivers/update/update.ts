import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverService } from '../../../services/driver.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { DriverI } from '../../../models/driver';

@Component({
  selector: 'app-drivers-update',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './update.html',
  providers: [MessageService]
})
export class UpdateComponent implements OnInit {
  id = 0;
  form;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: DriverService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      license: ['', Validators.required],
    });
  }

  ngOnInit() {
    const v = this.route.snapshot.paramMap.get('id');
    if (v) this.id = +v;
    if (this.id) {
      this.loading = true;
      this.svc.getById(this.id).subscribe({
        next: d => { this.form.patchValue(d); this.loading = false; },
        error: () => { this.ms.add({ severity: 'error', summary: 'Error cargando datos' }); this.loading = false; }
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete los campos' });
      return;
    }
    this.loading = true;
    this.svc.update(this.id, this.form.value as Partial<DriverI>).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Conductor actualizado' });
        this.router.navigate(['/drivers']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error actualizando' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/drivers']);
  }
}

