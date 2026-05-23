import { Injectable } from '@angular/core';
import { Role, User } from './auth';
import { AuthService } from './auth';

export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  private notes: Note[] = [
    {
      id: 1,
      title: 'Welcome Note',
      content: 'This is a demo note.',
      createdAt: new Date(),
    },
    {
      id: 2,
      title: 'Angular',
      content: 'Build CRUD operations.',
      createdAt: new Date(),
    },
  ];

  private users: User[] = [
    {
      name: 'Admin',
      email: 'admin@test.com',
      role: Role.ADMIN,
    },
    {
      name: 'John Doe',
      email: 'john@test.com',
      role: Role.USER,
    },
  ];

  constructor(private authService: AuthService) {}

  async getNotes(): Promise<Note[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.notes);
      }, 1000);
    });
  }

  async addNote(title: string, content: string): Promise<Note> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newNote: Note = {
          id: Date.now(),
          title,
          content,
          createdAt: new Date(),
        };

        this.notes.push(newNote);

        resolve(newNote);
      }, 1000);
    });
  }

  async updateNote(id: number, title: string, content: string): Promise<Note | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const noteIndex = this.notes.findIndex((note) => note.id === id);

        if (noteIndex === -1) {
          resolve(null);
          return;
        }

        this.notes[noteIndex] = {
          ...this.notes[noteIndex],
          title,
          content,
        };

        resolve(this.notes[noteIndex]);
      }, 1000);
    });
  }

  async deleteNote(id: number): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const initialLength = this.notes.length;

        this.notes = this.notes.filter((note) => note.id !== id);

        resolve(this.notes.length < initialLength);
      }, 1000);
    });
  }

  async getUsers(): Promise<User[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.users);
      }, 1000);
    });
  }

  async createUser(user: User, password: string): Promise<User | null> {
    return new Promise(async (resolve) => {
      setTimeout(async () => {
        const existingUser = this.users.find((u) => u.email === user.email);

        if (existingUser) {
          resolve(null);
          return;
        }

        this.users.push(user);

        await this.authService.register(user, password);

        resolve(user);
      }, 1000);
    });
  }

  async deleteUser(email: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const initialLength = this.users.length;

        this.users = this.users.filter((user) => user.email !== email);

        resolve(this.users.length < initialLength);
      }, 1000);
    });
  }
}
