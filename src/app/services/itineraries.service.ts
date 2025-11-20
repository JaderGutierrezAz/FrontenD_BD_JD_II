// src/app/services/itineraries.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, tap } from 'rxjs';

import { ItineraryI, ItineraryResponseI } from '../models/itineraries';

@Injectable({
  providedIn: 'root'
})
export class ItinerariesService {

  private url = 'http://127.0.0.1:8000/api/routes/itineraries/';

  private itemsSubject = new BehaviorSubject<ItineraryResponseI[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any>(this.url).pipe(
      map(res => {
        const items: ItineraryResponseI[] = res.results || res;
        this.itemsSubject.next(items);
        return items;
      })
    );
  }

  getOne(id: number) {
    return this.http.get<ItineraryResponseI>(`${this.url}${id}/`);
  }

  create(body: ItineraryI) {
    return this.http.post(this.url, body).pipe(
      tap(() => {
        // Reload list after creating
        this.getAll().subscribe();
      })
    );
  }

  update(id: number, body: ItineraryI) {
    return this.http.put(`${this.url}${id}/`, body).pipe(
      tap(() => {
        // Reload list after updating
        this.getAll().subscribe();
      })
    );
  }

  delete(id: number) {
    return this.http.delete(`${this.url}${id}/`).pipe(
      tap(() => {
        // 🔥 Actualizar lista sin refrescar página
        const current = this.itemsSubject.value;
        const updated = current.filter(it => it.id !== id);
        this.itemsSubject.next(updated);
      })
    );
  }
}