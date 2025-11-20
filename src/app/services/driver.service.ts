import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, catchError, tap, throwError, map } from 'rxjs';
import { DriverI, DriverResponseI } from '../models/driver';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class DriverService {
  private base = 'http://127.0.0.1:8000/api/vehicles/drivers';
  private data$ = new BehaviorSubject<DriverResponseI[]>([]);
  public drivers$ = this.data$.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<DriverResponseI[]> {
    return this.http.get<PaginatedResponse<DriverResponseI>>(`${this.base}/`).pipe(
      map(r => r.results),
      tap(d => this.data$.next(d)),
      catchError(e => throwError(() => e))
    );
  }

  getById(id: number): Observable<DriverResponseI> {
    return this.http.get<DriverResponseI>(`${this.base}/${id}/`);
  }

  create(data: DriverI): Observable<DriverResponseI> {
    return this.http.post<DriverResponseI>(`${this.base}/`, data).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, data: Partial<DriverI>): Observable<DriverResponseI> {
    return this.http.put<DriverResponseI>(`${this.base}/${id}/`, data).pipe(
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

