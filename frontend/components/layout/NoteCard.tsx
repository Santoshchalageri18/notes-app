import React from "react";
import { Note } from "@/lib/types";
import { formatDate } from "@/lib/utils/formatDate";

interface NoteCardProps {
  note: Note;
  onClick: () => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
        {note.note_title}
      </h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
        {note.note_content}
      </p>
      <p className="text-xs text-gray-500">
        Last Modified: {formatDate(note.last_update)}
      </p>
    </div>
  );
};
