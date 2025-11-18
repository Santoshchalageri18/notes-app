export interface User {
  user_id: string;
  user_name: string;
  user_email: string;
  created_on: string;
  last_update: string;
}

export interface Note {
  note_id: string;
  user_id: string;
  note_title: string;
  note_content: string;
  created_on: string;
  last_update: string;
}

export interface LoginCredentials {
  user_email: string;
  password: string;
}

export interface RegisterData {
  user_name: string;
  user_email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface NoteCreate {
  note_title: string;
  note_content: string;
}

export interface NoteUpdate {
  note_title?: string;
  note_content?: string;
}
