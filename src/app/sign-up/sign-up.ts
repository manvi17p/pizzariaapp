import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-sign-up',
  imports: [FormsModule, RouterModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  signup() {
    if (!this.username || !this.email || !this.password) {
      alert('Please fill all fields');
      return;
    }

    this.authService.signup(this.username, this.email, this.password)
      .then(() => {
        alert('Account created. Please login now.');
        this.authService.logout();
        this.router.navigate(['/login']);
      })
      .catch((err) => {
        alert(err.message);
      });
  }
}
