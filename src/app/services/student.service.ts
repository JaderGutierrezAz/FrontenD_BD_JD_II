import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, map, tap, catchError } from 'rxjs';
import { StudentI, StudentResponseI } from '../models/student';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl = 'http://localhost:8000/api/users/students';
  private studentsSubject = new BehaviorSubject<StudentResponseI[]>([]);
  public students$ = this.studentsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // 🔥 CORREGIDO: ahora devuelve el objeto paginado completo
  getAll(): Observable<PaginatedResponse<StudentResponseI>> {
    return this.http.get<PaginatedResponse<StudentResponseI>>(`${this.baseUrl}/`).pipe(
      tap(r => this.studentsSubject.next(r.results)), // mantenemos el observable de lista
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<StudentResponseI> {
    return this.http.get<StudentResponseI>(`${this.baseUrl}/${id}/`);
  }

  create(student: StudentI): Observable<StudentResponseI> {
    return this.http.post<StudentResponseI>(`${this.baseUrl}/`, student).pipe(
      tap(() => this.refreshList())
    );
  }

  update(id: number, student: Partial<StudentI>): Observable<StudentResponseI> {
    return this.http.put<StudentResponseI>(`${this.baseUrl}/${id}/`, student).pipe(
      tap(() => this.refreshList())
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`).pipe(
      tap(() => this.refreshList())
    );
  }

  refreshList(): void {
    this.getAll().subscribe();
  }
}

