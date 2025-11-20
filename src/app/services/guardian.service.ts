import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, tap, catchError, throwError } from 'rxjs';
import { GuardianI, GuardianResponseI } from '../models/guardian';

interface Paginated<T> { count:number; next:string|null; previous:string|null; results:T[]; }

@Injectable({ providedIn: 'root' })
export class GuardianService {
  private base = 'http://127.0.0.1:8000/api/users/guardians';
  private subj = new BehaviorSubject<GuardianResponseI[]>([]);
  public list$ = this.subj.asObservable();

  constructor(private http: HttpClient){}

  getAll() { return this.http.get<Paginated<GuardianResponseI>>(`${this.base}/`).pipe(map(r=>r.results), tap(s=>this.subj.next(s)), catchError(e=>throwError(()=>e))); }
  getById(id:number){ return this.http.get<GuardianResponseI>(`${this.base}/${id}/`); }
  create(data: GuardianI){ return this.http.post<GuardianResponseI>(`${this.base}/`, data).pipe(tap(()=>this.refresh())); }
  update(id:number, data: Partial<GuardianI>){ return this.http.put<GuardianResponseI>(`${this.base}/${id}/`, data).pipe(tap(()=>this.refresh())); }
  delete(id:number){ return this.http.delete<void>(`${this.base}/${id}/`).pipe(tap(()=>this.refresh())); }

  refresh(){ this.getAll().subscribe(); }
}
