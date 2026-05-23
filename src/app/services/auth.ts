import { Injectable } from '@angular/core';

import { LoadingService } from './loading';

export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export interface User {
  name?: string;
  email: string;
  role: Role;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private loadingService: LoadingService) {}

  async login(user: User): Promise<void> {
    this.loadingService.show();

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(user));
    } finally {
      this.loadingService.hide();
    }
  }

  async register(user: User, password: string): Promise<void> {
    this.loadingService.show();

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(user));
    } finally {
      this.loadingService.hide();
    }
  }

  async logout() {
    this.loadingService.show();

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      localStorage.removeItem('loggedIn');
      localStorage.removeItem('user');
    } finally {
      this.loadingService.hide();
    }
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('user');

    if (!user) {
      return null;
    }

    return JSON.parse(user);
  }

  getRole(): Role | null {
    const user = this.getCurrentUser();

    if (!user) {
      return null;
    }

    return user.role;
  }

  isAdmin(): boolean {
    return this.getRole() === Role.ADMIN;
  }
}
