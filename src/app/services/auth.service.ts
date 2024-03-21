import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor() {}

  private isAdminSubject = new BehaviorSubject<boolean>(true);
  isAdmin$ = this.isAdminSubject.asObservable();

  setAdmin(isAdmin: boolean): void {
    this.isAdminSubject.next(isAdmin);
  }

  loginFake(username: string, password: string): Observable<boolean> {
    // Simular autenticación exitosa para el usuario 'nico' y la contraseña '123'
    if (username === 'nico' && password === '123') {
      // Devolver un observable de true (autenticación exitosa)
      return of(true);
    } else {
      // Devolver un observable de false (autenticación fallida)
      return of(false);
    }
  }
}
