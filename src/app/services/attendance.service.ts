import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError, map } from 'rxjs';
import { AttendanceI, AttendanceResponseI } from '../models/attendance';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class AttendancesService {

  private base = 'http://127.0.0.1:8000/api/assignments/attendances';
  private subject = new BehaviorSubject<AttendanceResponseI[]>([]);
  public attendances$ = this.subject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<AttendanceResponseI[]> {
    return this.http.get<PaginatedResponse<AttendanceResponseI>>(`${this.base}/`).pipe(
      map(res => res.results),
      tap(data => this.subject.next(data)),
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<AttendanceResponseI> {
    return this.http.get<AttendanceResponseI>(`${this.base}/${id}/`);
  }

  create(data: AttendanceI): Observable<AttendanceResponseI> {
    return this.http.post<AttendanceResponseI>(`${this.base}/`, data).pipe(tap(() => this.refresh()));
  }

  update(id: number, data: Partial<AttendanceI>): Observable<AttendanceResponseI> {
    return this.http.put<AttendanceResponseI>(`${this.base}/${id}/`, data).pipe(tap(() => this.refresh()));
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}/`).pipe(tap(() => this.refresh()));
  }

  refresh() {
    this.getAll().subscribe();
  }
}
