import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService, Role } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  async login() {
    if (!this.email || !this.password) {
      return;
    }

    await this.authService.login({
      email: this.email,
      role: Role.USER,
    });

    if (this.authService.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
      return;
    }

    this.router.navigate(['/dashboard']);
  }

  createAccount() {
    this.router.navigate(['/register']);
  }
}
