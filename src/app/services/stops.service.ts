// src/app/services/stops.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError, map } from 'rxjs';
import { StopI, StopResponseI } from '../models/stops';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class StopsService {

  private base = 'http://127.0.0.1:8000/api/routes/stops';
  private stopsSubject = new BehaviorSubject<StopResponseI[]>([]);
  public stops$ = this.stopsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<StopResponseI[]> {
    return this.http.get<PaginatedResponse<StopResponseI>>(`${this.base}/`).pipe(
      map(res => res.results),
      tap(data => this.stopsSubject.next(data)),
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<StopResponseI> {
    return this.http.get<StopResponseI>(`${this.base}/${id}/`);
  }

  create(data: StopI): Observable<StopResponseI> {
    return this.http.post<StopResponseI>(`${this.base}/`, data).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, data: Partial<StopI>): Observable<StopResponseI> {
    return this.http.put<StopResponseI>(`${this.base}/${id}/`, data).pipe(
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
