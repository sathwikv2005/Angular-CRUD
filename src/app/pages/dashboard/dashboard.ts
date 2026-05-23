import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Api, Note } from '../../services/api';
import { AuthService, User } from '../../services/auth';
import { LoadingService } from '../../services/loading';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  user: User | null = null;

  notes: Note[] = [];

  title = '';
  content = '';

  editingId: string | null = null;

  showCreateForm = false;

  error = '';
  success = '';

  constructor(
    private api: Api,
    private authService: AuthService,
    public loadingService: LoadingService,
  ) {}

  openCreateForm() {
    console.log(this.editingId);
    this.resetForm();
    this.showCreateForm = true;
  }

  closeForm() {
    this.resetForm();
    this.showCreateForm = false;
  }

  async ngOnInit() {
    this.user = this.authService.getCurrentUser();

    await this.loadNotes();
  }

  async loadNotes() {
    this.error = '';

    this.loadingService.show();

    try {
      this.notes = await this.api.getNotes();
    } catch (err: any) {
      this.error = err.message || 'Failed to load notes.';
    } finally {
      this.loadingService.hide();
    }
  }

  async saveNote() {
    this.error = '';
    this.success = '';

    if (!this.title.trim() || !this.content.trim()) {
      this.error = 'Title and content are required.';
      return;
    }

    this.loadingService.show();

    try {
      if (this.editingId) {
        const updated = await this.api.updateNote(this.editingId, this.title, this.content);

        if (updated) {
          this.notes = this.notes.map((note) => (note._id === updated._id ? updated : note));

          this.success = 'Note updated successfully.';
        }
      } else {
        const note = await this.api.addNote(this.title, this.content);

        this.notes.unshift(note);

        this.success = 'Note created successfully.';
      }

      this.resetForm();
      this.showCreateForm = false;
    } catch (err: any) {
      this.error = err.message || 'Failed to save note.';
    } finally {
      this.loadingService.hide();
    }
  }

  editNote(note: Note) {
    this.error = '';
    this.success = '';

    this.editingId = note._id;

    this.title = note.title;
    this.content = note.description;

    this.showCreateForm = true;
  }

  async deleteNote(id: string) {
    this.error = '';
    this.success = '';

    this.loadingService.show();

    try {
      const deleted = await this.api.deleteNote(id);

      if (deleted) {
        this.notes = this.notes.filter((note) => note._id !== id);

        this.success = 'Note deleted successfully.';
      }
    } catch (err: any) {
      this.error = err.message || 'Failed to delete note.';
    } finally {
      this.loadingService.hide();
    }
  }

  resetForm() {
    this.editingId = null;
    this.title = '';
    this.content = '';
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
