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

  editingId: number | null = null;

  showCreateForm = false;

  constructor(
    private api: Api,
    private authService: AuthService,
    public loadingService: LoadingService,
  ) {}

  openCreateForm() {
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
    this.loadingService.show();

    try {
      this.notes = await this.api.getNotes();
    } finally {
      this.loadingService.hide();
    }
  }

  async saveNote() {
    if (!this.title.trim() || !this.content.trim()) {
      return;
    }

    this.loadingService.show();

    try {
      if (this.editingId) {
        const updated = await this.api.updateNote(this.editingId, this.title, this.content);

        if (updated) {
          this.notes = this.notes.map((note) => (note.id === updated.id ? updated : note));
        }
      } else {
        const note = await this.api.addNote(this.title, this.content);

        this.notes.unshift(note);
      }

      this.resetForm();
      this.showCreateForm = false;
    } finally {
      this.loadingService.hide();
    }
  }

  editNote(note: Note) {
    this.showCreateForm = false;

    this.editingId = note.id;
    this.title = note.title;
    this.content = note.content;
  }

  async deleteNote(id: number) {
    this.loadingService.show();

    try {
      const deleted = await this.api.deleteNote(id);

      if (deleted) {
        this.notes = this.notes.filter((note) => note.id !== id);
      }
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
    await this.authService.logout();

    location.reload();
  }
}
