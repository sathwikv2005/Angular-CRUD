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

  // expose enum to template
  Role = Role;

  // default selected role
  role: Role = Role.USER;

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  async register() {
    if (this.password !== this.confirmPassword) {
      return;
    }

    await this.authService.register(
      {
        name: this.name,
        email: this.email,
        role: this.role,
      },
      this.password,
    );

    if (this.authService.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
      return;
    }

    this.router.navigate(['/dashboard']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
