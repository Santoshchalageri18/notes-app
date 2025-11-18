import { create } from 'zustand';
import { Note } from '../types';

interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  isModalOpen: boolean;
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  deleteNote: (noteId: string) => void;
  setSelectedNote: (note: Note | null) => void;
  setModalOpen: (isOpen: boolean) => void;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  selectedNote: null,
  isModalOpen: false,
  setNotes: (notes) => set({ notes }),
  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
  updateNote: (note) =>
    set((state) => ({
      notes: state.notes.map((n) => (n.note_id === note.note_id ? note : n)),
    })),
  deleteNote: (noteId) =>
    set((state) => ({
      notes: state.notes.filter((n) => n.note_id !== noteId),
    })),
  setSelectedNote: (note) => set({ selectedNote: note }),
  setModalOpen: (isOpen) => set({ isModalOpen: isOpen }),
}));
