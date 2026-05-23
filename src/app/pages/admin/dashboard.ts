import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Api, Note } from '../../services/api';
import { AuthService, Role, User } from '../../services/auth';
import { LoadingService } from '../../services/loading';

type AdminTab = 'users' | 'tasks';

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
  notes: Note[] = [];

  totalUsers = 0;

  usersPage = 1;
  tasksPage = 1;

  hasMoreUsers = false;
  hasMoreTasks = false;

  totalUsersPages = 1;
  totalTasksPages = 1;

  loadingUsers = false;
  loadingTasks = false;

  Role = Role;

  activeTab: AdminTab = 'users';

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

  async setTab(tab: AdminTab) {
    this.activeTab = tab;

    this.error = '';
    this.success = '';

    if (tab === 'tasks') {
      await this.loadTasks();
    }
  }

  async loadUsers(page = 1) {
    this.error = '';

    this.loadingUsers = true;

    try {
      const response = await this.api.getUsers(page);

      this.users = response.users;

      this.usersPage = response.pagination.page;

      this.totalUsers = response.pagination.total;

      this.totalUsersPages = response.pagination.totalPages;

      this.hasMoreUsers = response.pagination.hasMore;
    } catch (err: any) {
      this.error = err.message || 'Failed to load users.';
    } finally {
      this.loadingUsers = false;
    }
  }

  async loadTasks(page = 1) {
    this.error = '';

    this.loadingTasks = true;

    try {
      const response = await this.api.getAllNotes(page);

      this.notes = response.notes;

      this.tasksPage = response.pagination.page;

      this.totalTasksPages = response.pagination.totalPages;

      this.hasMoreTasks = response.pagination.hasMore;
    } catch (err: any) {
      this.error = err.message || 'Failed to load tasks.';
    } finally {
      this.loadingTasks = false;
    }
  }

  async nextUsersPage() {
    if (!this.hasMoreUsers) return;

    await this.loadUsers(this.usersPage + 1);
  }

  async prevUsersPage() {
    if (this.usersPage === 1) return;

    await this.loadUsers(this.usersPage - 1);
  }

  async nextTasksPage() {
    if (!this.hasMoreTasks) return;

    await this.loadTasks(this.tasksPage + 1);
  }

  async prevTasksPage() {
    if (this.tasksPage === 1) return;

    await this.loadTasks(this.tasksPage - 1);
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

      await this.loadUsers(this.usersPage);

      this.newUser = {
        name: '',
        email: '',
        role: Role.USER,
      };

      this.password = '';

      this.success = 'User created successfully.';
    } catch (err: any) {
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
        await this.loadUsers(this.usersPage);

        this.success = 'User deleted successfully.';
      }
    } catch (err: any) {
      this.error = err.message || 'Failed to delete user.';
    } finally {
      this.loadingService.hide();
    }
  }

  async deleteTask(id: string) {
    this.error = '';
    this.success = '';

    this.loadingService.show();

    try {
      const deleted = await this.api.adminDeleteNote(id);

      if (deleted) {
        await this.loadTasks(this.tasksPage);

        this.success = 'Task deleted successfully.';
      }
    } catch (err: any) {
      this.error = err.message || 'Failed to delete task.';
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
