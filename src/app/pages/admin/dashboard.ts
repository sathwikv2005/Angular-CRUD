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
    this.loadingService.show();

    try {
      this.users = await this.api.getUsers();
      this.totalUsers = this.users.length;
    } finally {
      this.loadingService.hide();
    }
  }

  async createUser() {
    if (!this.newUser.name || !this.newUser.email || !this.password) {
      return;
    }

    const createdUser = await this.api.createUser(this.newUser, this.password);

    if (!createdUser) {
      alert('User already exists');
      return;
    }

    this.users = await this.api.getUsers();
    this.totalUsers = this.users.length;

    this.newUser = {
      name: '',
      email: '',
      role: Role.USER,
    };

    this.password = '';
  }

  async deleteUser(email: string) {
    this.loadingService.show();

    try {
      const deleted = await this.api.deleteUser(email);

      if (deleted) {
        this.users = this.users.filter((user) => user.email !== email);
        this.totalUsers = this.users.length;
      }
    } finally {
      this.loadingService.hide();
    }
  }

  async logout() {
    await this.authService.logout();

    location.reload();
  }
}
