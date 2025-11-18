from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
import uuid


class NoteModel(BaseModel):
    note_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    note_title: str = Field(..., min_length=1, max_length=200)
    note_content: str = Field(..., min_length=1)
    last_update: datetime = Field(default_factory=datetime.utcnow)
    created_on: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_schema_extra = {
            "example": {
                "note_title": "My First Note",
                "note_content": "This is the content of my note"
            }
        }
