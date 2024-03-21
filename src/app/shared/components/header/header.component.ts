import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  isAdmin = false;
  @Output() toggleSidenav = new EventEmitter<void>();
  constructor(private router: Router, private authSvc: AuthService) {}

  ngOnInit(): void {
    this.authSvc.isAdmin$.subscribe((isAdmin) => {
      this.isAdmin = isAdmin;
    });
  }
  onToggleSidenav() {
    this.toggleSidenav.emit();
  }

  onLogOut() {
    this.authSvc.setAdmin(false);

    // this.isAdmin = !this.isAdmin;
    this.router.navigate(['']);
  }
}
