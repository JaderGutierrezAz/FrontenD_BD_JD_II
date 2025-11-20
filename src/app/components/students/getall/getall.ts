import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { StudentService } from '../../../services/student.service';
import { StudentResponseI } from '../../../models/student';

@Component({
  selector: 'app-students-getall',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './getall.html',
  styleUrl: './getall.css',
})
export class GetallComponent implements OnInit, OnDestroy {
  students: StudentResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private studentService: StudentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadStudents();

    this.subscription.add(
      this.studentService.students$.subscribe(students => {
        this.students = students;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadStudents(): void {
    this.loading = true;
    this.subscription.add(
      this.studentService.getAll().subscribe({
        next: (res) => {
          this.students = res.results;     // ← CORREGIDO
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading students:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los estudiantes'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(student: StudentResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar al estudiante ${student.name}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteStudent(student.id);
      }
    });
  }

  deleteStudent(id: number): void {
    this.subscription.add(
      this.studentService.delete(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Estudiante eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el estudiante'
          });
        }
      })
    );
  }
}

