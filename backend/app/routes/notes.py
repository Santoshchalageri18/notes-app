from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas.note import NoteCreate, NoteUpdate, NoteResponse
from app.services.note_service import NoteService
from app.middleware.auth import get_current_user


router = APIRouter(prefix="/notes", tags=["Notes"])


@router.post("/", response_model=NoteResponse, status_code=status.HTTP_201_CREATED)
async def create_note(note_data: NoteCreate, current_user: dict = Depends(get_current_user)):
    """Create a new note."""
    note = await NoteService.create_note(note_data.model_dump(), current_user["user_id"])
    return note


@router.get("/", response_model=List[NoteResponse])
async def get_notes(current_user: dict = Depends(get_current_user)):
    """Get all notes for the current user."""
    notes = await NoteService.get_notes_by_user(current_user["user_id"])
    return notes


@router.get("/{note_id}", response_model=NoteResponse)
async def get_note(note_id: str, current_user: dict = Depends(get_current_user)):
    """Get a specific note by ID."""
    note = await NoteService.get_note_by_id(note_id, current_user["user_id"])
    
    if note is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )
    
    return note


@router.put("/{note_id}", response_model=NoteResponse)
async def update_note(
    note_id: str,
    note_data: NoteUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update a note."""
    updated_note = await NoteService.update_note(
        note_id,
        current_user["user_id"],
        note_data.model_dump(exclude_unset=True)
    )
    
    if updated_note is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )
    
    return updated_note


@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_note(note_id: str, current_user: dict = Depends(get_current_user)):
    """Delete a note."""
    deleted = await NoteService.delete_note(note_id, current_user["user_id"])
    
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Note not found"
        )
    
    return None
