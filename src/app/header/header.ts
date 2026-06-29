import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  userName: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.authService.user$.subscribe((user) => {
      if (!user) {
        this.userName = '';
        return;
      }

      const emailName = user.email.split('@')[0];
      const displayName = user.displayName || emailName;
      const cleanName = displayName.replace(/[0-9]/g, '');
      const firstName = cleanName.split(/[._\s]/)[0];

      this.userName = firstName
        ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
        : '';
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
