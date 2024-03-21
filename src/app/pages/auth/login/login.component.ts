import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm = this.fb.group({
    username: [''],
    password: [''],
  });
  constructor(
    private fb: FormBuilder,
    private authSvc: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  //   onLogin(): void {
  //     TODO:// Arreglar este metodo
  //   //   const formValue = this.loginForm.value;
  //   //   this.authFake.loginFake(formValue).subscribe((res) => {
  //   //     if (res) {
  //   //       this.router.navigate(['']);
  //   //     }
  //   //   });
  //   // }

  //   const formValue = this.loginForm.value;
  //   this.authFake.  loginFake(formValue.username, formValue.password)
  //     .subscribe((res) => {
  //       if (res) {
  //         // Redirigir al usuario a la ruta /dashboard si la autenticación es exitosa
  //         this.router.navigate(['/dashboard']);
  //       } else {
  //         // Manejar autenticación fallida (por ejemplo, mostrar un mensaje de error)
  //         console.error('Error en la autenticación');
  //       }
  //     });
  // }

  onLogin(): void {
    const formValue = this.loginForm.value;
    const username = formValue.username as string; // Convertir a string
    const password = formValue.password as string; // Convertir a string

    if (username && password) {
      this.authSvc.loginFake(username, password).subscribe((res) => {
        if (res) {
          // Redirigir al usuario a la ruta /dashboard si la autenticación es exitosa
          this.router.navigate(['admin/dashboard']);
          this.authSvc.setAdmin(true);

          // this.isAdmin = !this.isAdmin;
        } else {
          // Manejar autenticación fallida (por ejemplo, mostrar un mensaje de error)
          console.error('Error en la autenticación');
        }
      });
    } else {
      // Manejar el caso en que el nombre de usuario o la contraseña estén vacíos o sean nulos
      console.error('Nombre de usuario o contraseña no válidos');
    }
  }
}
