import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../pages/admin/ita-salud/ita-salud.component';
import { CategoriaMovimiento, Movimiento } from '../interfaces/formMovimientos';
import { FormGroup } from '@angular/forms';
// const URLAPI = 'http://localhost:8080/api/movimientos/';
@Injectable({
  providedIn: 'root',
})
export class ItaSaludService {
  private apiUrl = 'http://localhost:8080/api/movimientos/';

  constructor(private http: HttpClient) {}

  getMovimientos(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}all`);
  }
  setMovimiento(data: Movimiento): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiUrl}create`, data);
  }
  getAllCategories(): Observable<CategoriaMovimiento[]> {
    return this.http.get<CategoriaMovimiento[]>(
      `${this.apiUrl}getAllCategories`
    );
  }
}
