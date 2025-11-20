import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap, catchError, throwError } from 'rxjs';
import { RouteAssignmentI, RouteAssignmentResponseI } from '../models/route-assignment';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({ providedIn: 'root' })
export class RouteAssignmentService {

  private base = 'http://127.0.0.1:8000/api/assignments/route-assignments';
  private itemsSubject = new BehaviorSubject<RouteAssignmentResponseI[]>([]);
  public items$ = this.itemsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll(): Observable<RouteAssignmentResponseI[]> {
    return this.http.get<PaginatedResponse<RouteAssignmentResponseI>>(`${this.base}/`).pipe(
      map(res => res.results),
      tap(data => this.itemsSubject.next(data)),
      catchError(err => throwError(() => err))
    );
  }

  getById(id: number): Observable<RouteAssignmentResponseI> {
    return this.http.get<RouteAssignmentResponseI>(`${this.base}/${id}/`);
  }

  create(data: RouteAssignmentI): Observable<RouteAssignmentResponseI> {
    return this.http.post<RouteAssignmentResponseI>(`${this.base}/`, data).pipe(
      tap(() => this.refresh())
    );
  }

  update(id: number, data: Partial<RouteAssignmentI>): Observable<RouteAssignmentResponseI> {
    return this.http.put<RouteAssignmentResponseI>(`${this.base}/${id}/`, data).pipe(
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


