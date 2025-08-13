import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// PUBLIC_INTERFACE
export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private apiUrl = '/api/notes';

  constructor(private http: HttpClient) {}

  // PUBLIC_INTERFACE
  getNotes(search: string = ''): Observable<Note[]> {
    let params: any = {};
    if (search) params.q = search;
    return this.http.get<Note[]>(this.apiUrl, Object.keys(params).length ? { params } : undefined);
  }

  // PUBLIC_INTERFACE
  getNote(id: string): Observable<Note> {
    return this.http.get<Note>(`${this.apiUrl}/${id}`);
  }

  // PUBLIC_INTERFACE
  createNote(note: Partial<Note>): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, note);
  }

  // PUBLIC_INTERFACE
  updateNote(note: Note): Observable<Note> {
    return this.http.put<Note>(`${this.apiUrl}/${note.id}`, note);
  }

  // PUBLIC_INTERFACE
  deleteNote(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
