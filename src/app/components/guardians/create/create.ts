import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { GuardianService } from '../../../services/guardian.service';
import { GuardianI } from '../../../models/guardian';

@Component({
  selector: 'app-guardians-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './create.html',
  styleUrls: ['./create.css'],
  providers: [MessageService]
})
export class CreateComponent{
  form;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private svc: GuardianService,
    private ms: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      phone: ['',Validators.required],
      relationship: ['',],
    });
  }

  submit() {
    if (this.form.invalid) {
      this.ms.add({ severity: 'warn', summary: 'Complete', detail: 'Campos requeridos' });
      return;
    }
    this.loading = true;
    this.svc.create(this.form.value as GuardianI).subscribe({
      next: () => {
        this.ms.add({ severity: 'success', summary: 'Creado' });
        this.router.navigate(['/guardians']);
      },
      error: () => {
        this.ms.add({ severity: 'error', summary: 'Error' });
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/guardians']);
  }
}
