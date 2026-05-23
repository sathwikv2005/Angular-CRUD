import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';

  error = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  async login() {
    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Please enter email and password.';
      return;
    }

    try {
      await this.authService.login(this.email, this.password);

      if (this.authService.isAdmin()) {
        this.router.navigate(['/dashboard/admin']);
        return;
      }

      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error = err.message || 'Login failed.';
    }
  }

  createAccount() {
    this.router.navigate(['/register']);
  }
}
