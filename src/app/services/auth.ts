import { Injectable } from '@angular/core';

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
  login(user: User) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(user));
  }

  register(user: User) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('user');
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
