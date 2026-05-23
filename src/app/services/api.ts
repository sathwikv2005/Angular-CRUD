import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { User } from './auth';
import { LoadingService } from './loading';

export interface Note {
  _id: string;

  title: string;
  description: string;

  createdAt?: Date | string;
  updatedAt?: Date | string;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(
    private http: HttpClient,
    private loadingService: LoadingService,
  ) {}

  private handleError(error: unknown): never {
    console.error('[API ERROR]', error);

    if (error instanceof HttpErrorResponse) {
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
        this.http.get<{ notes: Note[] }>(`/api/notes`, {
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
      const responce = await firstValueFrom(
        this.http.post<{ note: Note }>(
          `/api/notes`,
          {
            title,
            description: content,
          },
          {
            withCredentials: true,
          },
        ),
      );
      return responce.note;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async updateNote(id: string, title: string, content: string): Promise<Note> {
    this.loadingService.show();

    try {
      const responce = await firstValueFrom(
        this.http.put<{ note: Note }>(
          `/api/notes/${id}`,
          {
            title,
            description: content,
          },
          {
            withCredentials: true,
          },
        ),
      );
      return responce.note;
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
        this.http.delete(`/api/notes/${id}`, {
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

  async getUsers(): Promise<User[]> {
    this.loadingService.show();

    try {
      const response = await firstValueFrom(
        this.http.get<{ users: User[] }>(`/api/admin/users`, {
          withCredentials: true,
        }),
      );

      return response.users;
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async getAllNotes(): Promise<Note[]> {
    this.loadingService.show();

    try {
      return await firstValueFrom(
        this.http.get<Note[]>(`/api/admin/notes`, {
          withCredentials: true,
        }),
      );
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async createUser(user: User, password: string): Promise<User> {
    this.loadingService.show();

    try {
      return await firstValueFrom(
        this.http.post<User>(
          `/user/create`,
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
    } catch (error) {
      this.handleError(error);
    } finally {
      this.loadingService.hide();
    }
  }

  async deleteUser(email: string): Promise<boolean> {
    this.loadingService.show();

    try {
      await firstValueFrom(this.http.post(`/admin/user`, { email }, { withCredentials: true }));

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
        this.http.delete(`/api/admin/notes/${id}`, {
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
