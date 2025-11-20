import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  Observable,
  BehaviorSubject,
  tap,
  catchError,
  throwError,
  map
} from 'rxjs';

import {
  MaintenanceI,
  MaintenanceResponseI,
  PaginatedResponse
} from '../models/maintenances';

@Injectable({ providedIn: 'root' })
export class MaintenancesService {

  private base = 'http://127.0.0.1:8000/api/operations/bus-maintenances';
  private maintenancesSubject = new BehaviorSubject<MaintenanceResponseI[]>([]);
  public maintenances$ = this.maintenancesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<MaintenanceResponseI[]> {
    return this.http.get<PaginatedResponse<MaintenanceResponseI>>(`${this.base}/`).pipe(
      map(res => res.results),
      tap(data => this.maintenancesSubject.next(data)),
      catchError(error => throwError(() => error))
    );
  }

  getById(id: number): Observable<MaintenanceResponseI> {
    return this.http.get<MaintenanceResponseI>(`${this.base}/${id}/`);
  }

  create(data: MaintenanceI): Observable<MaintenanceResponseI> {
    return this.http.post<MaintenanceResponseI>(`${this.base}/`, data).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, data: Partial<MaintenanceI>): Observable<MaintenanceResponseI> {
    return this.http.put<MaintenanceResponseI>(`${this.base}/${id}/`, data).pipe(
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
