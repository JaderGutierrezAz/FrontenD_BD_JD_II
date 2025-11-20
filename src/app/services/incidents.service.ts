import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap, catchError, throwError } from 'rxjs';
import { IncidentI, IncidentResponseI } from '../models/incidents';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class IncidentsService {

  private base = 'http://127.0.0.1:8000/api/operations/incidents';
  private subject = new BehaviorSubject<IncidentResponseI[]>([]);
  public incidents$ = this.subject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<IncidentResponseI[]> {
    return this.http.get<PaginatedResponse<IncidentResponseI>>(`${this.base}/`).pipe(
      map(r => r.results),
      tap(list => this.subject.next(list)),
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<IncidentResponseI> {
    return this.http.get<IncidentResponseI>(`${this.base}/${id}/`);
  }

  create(payload: IncidentI): Observable<IncidentResponseI> {
    return this.http.post<IncidentResponseI>(`${this.base}/`, payload).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, payload: Partial<IncidentI>): Observable<IncidentResponseI> {
    return this.http.put<IncidentResponseI>(`${this.base}/${id}/`, payload).pipe(
      tap(() => this.refresh())
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}/`).pipe(
      tap(() => this.refresh())
    );
  }

  refresh() {
    this.getAll().subscribe();
  }
}
