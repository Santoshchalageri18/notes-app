import axiosInstance from './axios';
import { Note, NoteCreate, NoteUpdate } from '../types';

export const notesAPI = {
  getNotes: async (): Promise<Note[]> => {
    const response = await axiosInstance.get<Note[]>('/notes/');
    return response.data;
  },

  getNote: async (noteId: string): Promise<Note> => {
    const response = await axiosInstance.get<Note>(`/notes/${noteId}`);
    return response.data;
  },

  createNote: async (data: NoteCreate): Promise<Note> => {
    const response = await axiosInstance.post<Note>('/notes/', data);
    return response.data;
  },

  updateNote: async (noteId: string, data: NoteUpdate): Promise<Note> => {
    const response = await axiosInstance.put<Note>(`/notes/${noteId}`, data);
    return response.data;
  },

  deleteNote: async (noteId: string): Promise<void> => {
    await axiosInstance.delete(`/notes/${noteId}`);
  },
};
