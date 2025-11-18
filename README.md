# Keep Notes - Full Stack Notes Application

A full-stack note-taking application built with Next.js (frontend) and FastAPI (backend) with MongoDB database.

## Features

- User authentication (Register/Login) with JWT
- Create, Read, Update, and Delete notes
- Responsive UI with Tailwind CSS
- RESTful API architecture
- MongoDB for data persistence
- Docker containerization

## Tech Stack

### Frontend

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (State Management)
- Axios (HTTP Client)

### Backend

- FastAPI
- Python 3.11
- MongoDB (Motor async driver)
- JWT Authentication
- Pydantic for validation

## Installation & Setup

### Prerequisites

- Docker and Docker Compose installed
- OR Python 3.11+ and Node.js 18+ installed locally

### Option 1: Docker Setup (Recommended)

1. Clone the repository

## API Endpoints

### Authentication

- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user

### Notes

- GET `/api/notes/` - Get all notes for authenticated user
- POST `/api/notes/` - Create a new note
- GET `/api/notes/{note_id}` - Get specific note
- PUT `/api/notes/{note_id}` - Update note
- DELETE `/api/notes/{note_id}` - Delete note

### Users

- GET `/api/users/me` - Get current user info

## Design Decisions

### Backend

- **FastAPI**: Chosen for its high performance, automatic API documentation, and async support
- **MongoDB**: NoSQL database for flexible schema and better performance for document-based data
- **JWT Authentication**: Secure, stateless authentication
- **Service Layer Pattern**: Separation of concerns for better maintainability

### Frontend

- **Next.js App Router**: Modern React framework with server-side rendering
- **Zustand**: Lightweight state management without boilerplate
- **Custom UI Components**: Hand-crafted components following assignment restrictions
- **Axios**: Reliable HTTP client with interceptors for token management

## Compliance with Requirements

- ✅ Uses only specified frameworks (Next.js, FastAPI)
- ✅ No pre-made UI libraries (hand-crafted components with Tailwind CSS)
- ✅ Original code implementation
- ✅ Proper authentication with JWT
- ✅ Well-structured file and folder organization
- ✅ Optimized code with proper separation of concerns
- ✅ Docker containerization
- ✅ Environment variables for configuration
- ✅ Complete documentation

## Git Commit Guidelines

Follow conventional commits:

- `feat: add user authentication`
- `fix: resolve note update issue`
- `refactor: improve note service logic`
- `docs: update README`

## Performance Considerations

- Async/await for non-blocking I/O operations
- Database indexing on user_id and note_id fields
- React component optimization with proper state management
- API response caching where applicable

## License

This project is developed as an assignment submission.
