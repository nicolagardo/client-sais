import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
  HttpResponse,
} from '@angular/common/http';
import { Observable, Subject, catchError, tap, throwError } from 'rxjs';
import { ApiResponse } from '../pages/admin/ita-salud/ita-salud.component';
import {
  ApiResponseMovimientoCatNom,
  CategoriaMovimiento,
  Movimiento,
  MovimientoCatNombreDTO,
} from '../interfaces/formMovimientos';
import { FormGroup } from '@angular/forms';
// const URLAPI = 'http://localhost:8080/api/movimientos/';
@Injectable({
  providedIn: 'root',
})
export class ItaSaludService {
  private apiUrl = 'http://localhost:8080/api/movimientos/';
  private _nuevoMovimientoSubject$ = new Subject<void>();
  private nuevaCategoriaSubject = new Subject<void>();
  constructor(private http: HttpClient) {}

  getMovimientos(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}all`);
  }
  saveMovimiento(movimiento: Movimiento): Observable<ApiResponse> {
    // Verifica si el objeto tiene un id para decidir entre PUT y POST

    if (movimiento.id) {
      // Realiza una actualización (PUT)
      console.log('edit');
      // this._nuevoMovimientoSubject$.next(movimiento);
      return this.putMovimiento(movimiento, movimiento.id).pipe(
        tap(() => {
          this._nuevoMovimientoSubject$.next();
        })
      );
    } else {
      // Realiza una creación (POST)
      console.log('create');
      return this.setMovimiento(movimiento).pipe(
        tap(() => {
          this._nuevoMovimientoSubject$.next();
        })
      );
    }
  }

  setMovimiento(data: Movimiento): Observable<ApiResponse> {
    this._nuevoMovimientoSubject$.next();

    return this.http.post<ApiResponse>(`${this.apiUrl}create`, data);
  }
  putMovimiento(data: Movimiento, id: number): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(`${this.apiUrl}update/${id}`, data);
  }

  deleteMovimiento(id: number): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(`${this.apiUrl}delete/${id}`).pipe(
      tap(() => {
        this._nuevoMovimientoSubject$.next();
      })
    );
  }

  getAllCategories(): Observable<CategoriaMovimiento[]> {
    return this.http.get<CategoriaMovimiento[]>(
      `${this.apiUrl}getAllCategories`
    );
  }
  getNuevoMovimientoSubject$() {
    console.log('AS OBSERVBLE->', this._nuevoMovimientoSubject$);
    return this._nuevoMovimientoSubject$;
    // .pipe(
    //   tap(()=>{

    //   })
    // )
  }

  getMovimientosFilterDate(anio: number, mes: number): Observable<ApiResponse> {
    const params = new HttpParams()
      .set('anio', anio.toString())
      .set('mes', mes.toString());
    return this.http.get<ApiResponse>(`${this.apiUrl}filtrarPorMes`, {
      params,
    });
  }

  getMovimientosFiltroMesDia(
    anio: number,
    mes: number,
    diaInicio: number,
    diaFin: number
  ): Observable<ApiResponseMovimientoCatNom> {
    const params = new HttpParams()
      .set('anio', anio.toString())
      .set('mes', mes.toString())
      .set('diaInicio', diaInicio.toString())
      .set('diaFin', diaFin.toString());
    return this.http.get<ApiResponseMovimientoCatNom>(
      `${this.apiUrl}filtrarPorMesDia`,
      {
        params,
      }
    );
  }

  enviarCategoria(cat: CategoriaMovimiento) {
    this.postCategory(cat).subscribe({
      next: (respuesta) => {
        console.log('Respuesta del servidor:', respuesta);
      },
      error: (error) => {
        console.error('Error al enviar la categoría:', error);
      },
    });
  }

  postCategory(category: CategoriaMovimiento): Observable<any> {
    console.log('en el service->', category);

    return this.http.post<any>(`${this.apiUrl}createCategory`, category).pipe(
      catchError((error) => {
        console.error('Error en la solicitud HTTP:', error);
        throw error;
      })
    );
  }

  updateCategory(
    categoriaMovimiento: CategoriaMovimiento
  ): Observable<CategoriaMovimiento> {
    const url = `${this.apiUrl}updateCategory/${categoriaMovimiento.id}`;
    return this.http.put<any>(url, categoriaMovimiento).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error en la solicitud:', error);
        return throwError(error);
      })
    );
  }

  deleteCategory(id: number): Observable<any> {
    const url = `${this.apiUrl}deleteCategory/${id}`;
    return this.http.delete<any>(url).pipe(
      catchError((error) => {
        console.error('Error al borrar category', error);
        throw error;
      })
    );
  }
}
