import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { User } from './auth';
import { LoadingService } from './loading';

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export interface PaginatedUsersResponse {
  users: User[];
  pagination: Pagination;
}

export interface PaginatedNotesResponse {
  notes: Note[];
  pagination: Pagination;
}
export interface Note {
  _id: string;

  title: string;
  description: string;

  user_id?: {
    _id: string;
    email: string;
  };

  createdAt?: Date | string;
  updatedAt?: Date | string;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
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
    console.error('[API ERROR]', error);

    if (error instanceof HttpErrorResponse) {
      // express-validator style errors
      if (Array.isArray(error.error?.errors)) {
        const messages = error.error.errors.map((err: any) => err.msg).filter(Boolean);

        throw new Error(messages.join('\n'));
      }

      const message =
        error.error?.message || error.error?.error || error.message || 'Request failed';

      throw new Error(message);
    }

    throw new Error('Something went wrong');
  }

  async getNotes(): Promise<Note[]> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.get<{ notes: Note[] }>(this.withDelay('/api/notes'), {
          withCredentials: true,
        }),
      );

      return response.notes;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async addNote(title: string, content: string): Promise<Note> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.post<{ note: Note }>(
          this.withDelay('/api/notes'),
          {
            title,
            description: content,
          },
          {
            withCredentials: true,
          },
        ),
      );

      return response.note;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async updateNote(id: string, title: string, content: string): Promise<Note> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.put<{ note: Note }>(
          this.withDelay(`/api/notes/${id}`),
          {
            title,
            description: content,
          },
          {
            withCredentials: true,
          },
        ),
      );

      return response.note;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async deleteNote(id: string): Promise<boolean> {
    this.loadingService.show();

    try {
      await firstValueFrom(
        this.http.delete(this.withDelay(`/api/notes/${id}`), {
          withCredentials: true,
        }),
      );

      return true;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async getUsers(page = 1): Promise<PaginatedUsersResponse> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.get<PaginatedUsersResponse>(this.withDelay(`/api/admin/users?page=${page}`), {
          withCredentials: true,
        }),
      );

      return response;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async getAllNotes(page = 1): Promise<PaginatedNotesResponse> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.get<PaginatedNotesResponse>(this.withDelay(`/api/admin/notes?page=${page}`), {
          withCredentials: true,
        }),
      );

      return response;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async createUser(user: User, password: string): Promise<User> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.post<{ user: User }>(
          this.withDelay('/user/create'),
          {
            name: user.name,
            email: user.email,
            password,
            role: user.role,
            nologin: true,
          },
          {
            withCredentials: true,
          },
        ),
      );

      return response.user;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async deleteUser(email: string): Promise<boolean> {
    this.loadingService.show();

    try {
      await firstValueFrom(
        this.http.post(this.withDelay('/admin/user'), { email }, { withCredentials: true }),
      );

      return true;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async adminDeleteNote(id: string): Promise<boolean> {
    this.loadingService.show();

    try {
      await firstValueFrom(
        this.http.delete(this.withDelay(`/api/admin/notes/${id}`), {
          withCredentials: true,
        }),
      );

      return true;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }
}
