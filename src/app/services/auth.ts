import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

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
  private currentUser: User | null = null;

  // delay in milliseconds
  private readonly delay = 1000;

  constructor(
    private http: HttpClient,
    private loadingService: LoadingService,
  ) {}

  private withDelay(url: string): string {
    const separator = url.includes('?') ? '&' : '?';

    return `${url}${separator}delay=${this.delay}`;
  }

  private handleError(error: unknown): never {
    console.error('[AUTH ERROR]', error);

    if (error instanceof HttpErrorResponse) {
      // express-validator style errors
      if (Array.isArray(error.error?.errors)) {
        const messages = error.error.errors.map((err: any) => err.msg).filter(Boolean);

        throw new Error(messages.join('\n'));
      }

      const message =
        error.error?.message || error.error?.error || error.message || 'Authentication failed';

      throw new Error(message);
    }

    throw new Error('Something went wrong');
  }

  async login(email: string, password: string): Promise<void> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.post<any>(
          this.withDelay('/user/login'),
          {
            email,
            password,
          },
          {
            withCredentials: true,
          },
        ),
      );

      this.currentUser = response.user;

      localStorage.setItem('user', JSON.stringify(this.currentUser));
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async register(user: User, password: string): Promise<void> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.post<any>(
          this.withDelay('/user/create'),
          {
            name: user.name,
            email: user.email,
            password,
            role: user.role,
          },
          {
            withCredentials: true,
          },
        ),
      );

      this.currentUser = response.user;

      localStorage.setItem('user', JSON.stringify(this.currentUser));
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async logout(): Promise<void> {
    this.loadingService.show();

    try {
      await firstValueFrom(
        this.http.get(this.withDelay('/user/logout'), {
          withCredentials: true,
        }),
      );
    } catch (error) {
      this.handleError(error);
    } finally {
      this.currentUser = null;

      localStorage.removeItem('user');

      this.loadingService.hide();
    }
  }

  async refreshUser(): Promise<User | null> {
    try {
      const user = await firstValueFrom(
        this.http.get<User>(this.withDelay('/api/user'), {
          withCredentials: true,
        }),
      );

      this.currentUser = user;

      localStorage.setItem('user', JSON.stringify(user));

      return user;
    } catch {
      this.currentUser = null;

      localStorage.removeItem('user');

      return null;
    }
  }

  async isLoggedIn(): Promise<boolean> {
    const user = await this.refreshUser();

    return !!user;
  }

  getCurrentUser(): User | null {
    if (this.currentUser) {
      return this.currentUser;
    }

    const user = localStorage.getItem('user');

    if (!user) {
      return null;
    }

    this.currentUser = JSON.parse(user);

    return this.currentUser;
  }

  getRole(): Role | null {
    return this.getCurrentUser()?.role ?? null;
  }

  isAdmin(): boolean {
    return this.getRole() === Role.ADMIN;
  }
}
