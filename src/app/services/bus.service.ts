import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError, map } from 'rxjs';
import { BusI, BusResponseI } from '../models/bus';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class BusService {
  private base = 'http://127.0.0.1:8000/api/vehicles/buses';
  private busesSubject = new BehaviorSubject<BusResponseI[]>([]);
  public buses$ = this.busesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<BusResponseI[]> {
    return this.http.get<PaginatedResponse<BusResponseI>>(`${this.base}/`).pipe(
      map(res => res.results),
      tap(data => this.busesSubject.next(data)),
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<BusResponseI> {
    return this.http.get<BusResponseI>(`${this.base}/${id}/`);
  }

  create(data: BusI): Observable<BusResponseI> {
    return this.http.post<BusResponseI>(`${this.base}/`, data).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, data: Partial<BusI>): Observable<BusResponseI> {
    return this.http.put<BusResponseI>(`${this.base}/${id}/`, data).pipe(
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

