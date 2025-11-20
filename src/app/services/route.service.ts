import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RouteResponseI, RouteCreateI, RouteUpdateI } from '../models/route';

export interface PaginatedRouteResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: RouteResponseI[];
}

@Injectable({
  providedIn: 'root'
})
export class RouteService {

  private url = 'http://127.0.0.1:8000/api/routes/routes/';

  constructor(private http: HttpClient) {}

  getAll(): Observable<PaginatedRouteResponse> {
    return this.http.get<PaginatedRouteResponse>(this.url);
  }

  getById(id: number): Observable<RouteResponseI> {
    return this.http.get<RouteResponseI>(`${this.url}${id}/`);
  }

  create(body: RouteCreateI): Observable<RouteResponseI> {
    return this.http.post<RouteResponseI>(this.url, body);
  }

  update(id: number, body: RouteUpdateI): Observable<RouteResponseI> {
    return this.http.put<RouteResponseI>(`${this.url}${id}/`, body);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<void>(`${this.url}${id}/`).pipe(tap(() => this.refresh()));
  };

  refresh() {
    this.getAll().subscribe();
  }
}







