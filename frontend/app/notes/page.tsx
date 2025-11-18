"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { notesAPI } from "@/lib/api/notes";
import { authAPI } from "@/lib/api/auth";
import { useAuthStore } from "@/lib/store/authStore";
import { useNotesStore } from "@/lib/store/notesStore";
import { Header } from "@/components/layout/Header";
import { NoteCard } from "@/components/layout/NoteCard";
import { Modal } from "@/components/ui/Modal";
import { NoteForm } from "@/components/layout/NoteForm";
import { Button } from "@/components/ui/Button";
import { Note, NoteCreate } from "@/lib/types";

export default function NotesPage() {
  const router = useRouter();
  const { isAuthenticated, setAuth, setUser } = useAuthStore();
  const {
    notes,
    selectedNote,
    isModalOpen,
    setNotes,
    addNote,
    updateNote,
    deleteNote,
    setSelectedNote,
    setModalOpen,
  } = useNotesStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const user = await authAPI.getCurrentUser();
        setAuth(user, token);
        await fetchNotes();
      } catch (error) {
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const fetchNotes = async () => {
    try {
      const fetchedNotes = await notesAPI.getNotes();
      setNotes(fetchedNotes);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  const handleCreateNote = async (data: NoteCreate) => {
    try {
      const newNote = await notesAPI.createNote(data);
      addNote(newNote);
      setModalOpen(false);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const handleUpdateNote = async (data: NoteCreate) => {
    if (!selectedNote) return;
    try {
      const updatedNote = await notesAPI.updateNote(selectedNote.note_id, data);
      updateNote(updatedNote);
      setModalOpen(false);
      setSelectedNote(null);
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  const handleDeleteNote = async () => {
    if (!selectedNote) return;
    try {
      await notesAPI.deleteNote(selectedNote.note_id);
      deleteNote(selectedNote.note_id);
      setModalOpen(false);
      setSelectedNote(null);
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const openCreateModal = () => {
    setSelectedNote(null);
    setModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setSelectedNote(note);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedNote(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Your Notes</h1>
          <Button onClick={openCreateModal}>+ Add Notes</Button>
        </div>

        {notes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">
              No notes yet. Create your first note!
            </p>
            <Button onClick={openCreateModal}>Create Note</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {notes.map((note) => (
              <NoteCard
                key={note.note_id}
                note={note}
                onClick={() => openEditModal(note)}
              />
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedNote ? "Edit Note" : "Add Note"}
      >
        <NoteForm
          note={selectedNote}
          onSubmit={selectedNote ? handleUpdateNote : handleCreateNote}
          onDelete={selectedNote ? handleDeleteNote : undefined}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}
