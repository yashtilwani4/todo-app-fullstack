# Todo API - Backend

A FastAPI backend for managing tasks with JWT authentication.

## Tech Stack

- FastAPI
- SQLModel (SQLAlchemy + Pydantic)
- JWT Authentication (python-jose)
- bcrypt for password hashing
- SQLite (development)
- Uvicorn ASGI server

## Features

- User authentication (signup/login)
- JWT token-based authorization
- Task CRUD operations
- Task filtering by status
- User-specific task isolation
- Password hashing with bcrypt
- CORS enabled for frontend

## Setup Instructions

### Prerequisites

- Python 3.9 or higher
- pip

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create environment file:
```bash
cp .env.example .env
```

6. Generate a secure secret key:
```bash
openssl rand -hex 32
```
Update SECRET_KEY in .env with the generated key

### Running the Server

Start the development server:
```bash
uvicorn main:app --reload
```

The API will be available at: http://localhost:8000

API Documentation (Swagger UI): http://localhost:8000/docs
Alternative docs (ReDoc): http://localhost:8000/redoc

## Project Structure

```
backend/
├── main.py              # FastAPI app entry point
├── requirements.txt     # Python dependencies
├── .env.example        # Environment variables template
├── app/
│   ├── __init__.py
│   ├── config.py       # Configuration settings
│   ├── database.py     # Database connection
│   ├── models.py       # SQLModel database models
│   ├── schemas.py      # Pydantic schemas
│   ├── auth.py         # Authentication utilities
│   └── routes/
│       ├── __init__.py
│       ├── auth.py     # Auth endpoints
│       ├── users.py    # User endpoints
│       └── tasks.py    # Task endpoints
```

## Database Models

### User
- id: int (primary key)
- name: str
- email: str (unique)
- password_hash: str
- created_at: datetime

### Task
- id: int (primary key)
- title: str
- description: str (optional)
- status: enum (Pending | In Progress | Completed)
- user_id: int (foreign key)
- created_at: datetime
- updated_at: datetime

## API Endpoints

### Authentication

#### Signup
```bash
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```


### Users

#### Get Current User
```bash
GET /users/me
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-01T00:00:00"
}
```

### Tasks

#### Get All Tasks
```bash
GET /tasks
Authorization: Bearer <token>

# With filter
GET /tasks?status=Pending

Response:
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "Pending",
    "user_id": 1,
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
]
```

#### Get Single Task
```bash
GET /tasks/1
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Pending",
  "user_id": 1,
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00"
}
```

#### Create Task
```bash
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}

Response:
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Pending",
  "user_id": 1,
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00"
}
```

#### Update Task
```bash
PUT /tasks/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "Completed"
}

Response:
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Completed",
  "user_id": 1,
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T12:00:00"
}
```

#### Delete Task
```bash
DELETE /tasks/1
Authorization: Bearer <token>

Response:
{
  "message": "Task deleted successfully"
}
```

## cURL Examples

### Complete Workflow

1. Signup:
```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

2. Login:
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

3. Get current user (replace TOKEN):
```bash
curl -X GET http://localhost:8000/users/me \
  -H "Authorization: Bearer TOKEN"
```

4. Create task:
```bash
curl -X POST http://localhost:8000/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'
```

5. Get all tasks:
```bash
curl -X GET http://localhost:8000/tasks \
  -H "Authorization: Bearer TOKEN"
```

6. Update task:
```bash
curl -X PUT http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"Completed"}'
```

7. Delete task:
```bash
curl -X DELETE http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer TOKEN"
```

## Environment Variables

Create a `.env` file:

```
DATABASE_URL=sqlite:///./todo.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 30 minutes (configurable)
- All task endpoints require authentication
- Users can only access their own tasks
- CORS configured for frontend access

## Database

The app uses SQLite by default. The database file `todo.db` is created automatically on first run.

To use PostgreSQL, update DATABASE_URL in .env:
```
DATABASE_URL=postgresql://user:password@localhost/dbname
```

## Error Handling

The API returns standard HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 422: Validation Error
- 500: Internal Server Error

## Testing

Use the interactive API docs at http://localhost:8000/docs to test endpoints.

## Notes

- Database is created automatically on startup
- Default token expiration is 30 minutes
- Change SECRET_KEY in production
- SQLite is for development; use PostgreSQL for production
