from datetime import datetime
from typing import List, Optional
from app.core.database import get_database
from app.models.note import NoteModel


class NoteService:
    @staticmethod
    async def create_note(note_data: dict, user_id: str) -> dict:
        """Create a new note."""
        db = await get_database()
        
        note_data["user_id"] = user_id
        note = NoteModel(**note_data)
        note_dict = note.model_dump()
        
        await db.notes.insert_one(note_dict)
        
        return note_dict
    
    @staticmethod
    async def get_notes_by_user(user_id: str) -> List[dict]:
        """Get all notes for a user."""
        db = await get_database()
        notes = await db.notes.find({"user_id": user_id}).sort("last_update", -1).to_list(None)
        return notes
    
    @staticmethod
    async def get_note_by_id(note_id: str, user_id: str) -> Optional[dict]:
        """Get a specific note by ID."""
        db = await get_database()
        note = await db.notes.find_one({"note_id": note_id, "user_id": user_id})
        return note
    
    @staticmethod
    async def update_note(note_id: str, user_id: str, update_data: dict) -> Optional[dict]:
        """Update a note."""
        db = await get_database()
        
        # Add last_update timestamp
        update_data["last_update"] = datetime.utcnow()
        
        # Remove None values
        update_data = {k: v for k, v in update_data.items() if v is not None}
        
        result = await db.notes.update_one(
            {"note_id": note_id, "user_id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count == 0:
            return None
        
        updated_note = await db.notes.find_one({"note_id": note_id, "user_id": user_id})
        return updated_note
    
    @staticmethod
    async def delete_note(note_id: str, user_id: str) -> bool:
        """Delete a note."""
        db = await get_database()
        result = await db.notes.delete_one({"note_id": note_id, "user_id": user_id})
        return result.deleted_count > 0
