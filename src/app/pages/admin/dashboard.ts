import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Api } from '../../services/api';
import { AuthService, Role, User } from '../../services/auth';
import { LoadingService } from '../../services/loading';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class AdminDashboard implements OnInit {
  currentUser: User | null = null;

  users: User[] = [];
  totalUsers = 0;

  Role = Role;

  error = '';
  success = '';

  newUser: User = {
    name: '',
    email: '',
    role: Role.USER,
  };

  password = '';

  constructor(
    private api: Api,
    private authService: AuthService,
    public loadingService: LoadingService,
  ) {}

  async ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();

    await this.loadUsers();
  }

  async loadUsers() {
    this.error = '';

    this.loadingService.show();

    try {
      this.users = await this.api.getUsers();
      this.totalUsers = this.users.length;
    } catch (err: any) {
      this.error = err.message || 'Failed to load users.';
    } finally {
      this.loadingService.hide();
    }
  }

  async createUser() {
    this.error = '';
    this.success = '';

    if (!this.newUser.name || !this.newUser.email || !this.password) {
      this.error = 'Please fill all fields.';
      return;
    }

    try {
      await this.api.createUser(this.newUser, this.password);

      this.users = await this.api.getUsers();
      this.totalUsers = this.users.length;

      this.newUser = {
        name: '',
        email: '',
        role: Role.USER,
      };

      this.password = '';

      this.success = 'User created successfully.';
    } catch (err: any) {
      console.log(err);
      this.error = err.message || 'Failed to create user.';
    }
  }

  async deleteUser(email: string) {
    this.error = '';
    this.success = '';

    this.loadingService.show();

    try {
      const deleted = await this.api.deleteUser(email);

      if (deleted) {
        this.users = this.users.filter((user) => user.email !== email);
        this.totalUsers = this.users.length;

        this.success = 'User deleted successfully.';
      }
    } catch (err: any) {
      this.error = err.message || 'Failed to delete user.';
    } finally {
      this.loadingService.hide();
    }
  }

  async logout() {
    try {
      await this.authService.logout();

      location.reload();
    } catch (err: any) {
      this.error = err.message || 'Logout failed.';
    }
  }
}
