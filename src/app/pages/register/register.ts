import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService, Role } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  error = '';
  success = '';

  // expose enum to template
  Role = Role;

  role: Role = Role.USER;

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  async register() {
    this.error = '';

    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.error = 'Please fill all fields.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    try {
      await this.authService.register(
        {
          name: this.name,
          email: this.email,
          role: this.role,
        },
        this.password,
      );

      if (this.authService.isAdmin()) {
        this.router.navigate(['/dashboard/admin']);
        return;
      }

      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error = err.message || 'Registration failed.';
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
