"use client";

import React, { useState, useEffect } from "react";
import { Note, NoteCreate } from "@/lib/types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

interface NoteFormProps {
  note?: Note | null;
  onSubmit: (data: NoteCreate) => Promise<void>;
  onDelete?: () => Promise<void>;
  onCancel: () => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({
  note,
  onSubmit,
  onDelete,
  onCancel,
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.note_title);
      setContent(note.note_content);
    }
  }, [note]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({ note_title: title, note_content: content });
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error submitting note:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (
      onDelete &&
      window.confirm("Are you sure you want to delete this note?")
    ) {
      setIsSubmitting(true);
      try {
        await onDelete();
      } catch (error) {
        console.error("Error deleting note:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter note title"
        required
      />
      <Textarea
        label="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter note content"
        rows={8}
        required
      />
      <div className="flex gap-2 justify-end">
        {note && onDelete && (
          <Button
            type="button"
            variant="danger"
            onClick={handleDelete}
            disabled={isSubmitting}
          >
            Delete
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {note ? "Save" : "Add"}
        </Button>
      </div>
    </form>
  );
};
