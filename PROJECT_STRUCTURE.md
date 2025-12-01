# Todo App - Complete Project Structure

## Overview

This is a full-stack Todo application with:
- **Frontend**: React Native (Expo) mobile app
- **Backend**: FastAPI Python server
- **Database**: SQLite (development)
- **Authentication**: JWT tokens

---

## Directory Structure

```
todo-app/
│
├── frontend/                      # React Native mobile app
│   ├── App.tsx                   # Main app entry point
│   ├── app.json                  # Expo configuration
│   ├── package.json              # Node dependencies
│   ├── tsconfig.json             # TypeScript config
│   ├── .env.example              # Environment variables template
│   ├── .gitignore               # Git ignore rules
│   │
│   └── src/
│       ├── api/                  # API integration layer
│       │   ├── axios.ts         # Axios instance with interceptors
│       │   ├── auth.ts          # Authentication API calls
│       │   └── tasks.ts         # Task API calls
│       │
│       ├── context/              # React Context
│       │   └── AuthContext.tsx  # Global auth state management
│       │
│       ├── navigation/           # Navigation configuration
│       │   └── AppNavigator.tsx # Stack & Tab navigation setup
│       │
│       └── screens/              # App screens
│           ├── LoginScreen.tsx
│           ├── SignupScreen.tsx
│           ├── DashboardScreen.tsx
│           └── ProfileScreen.tsx
│
├── backend/                       # FastAPI backend server
│   ├── main.py                   # FastAPI app entry point
│   ├── requirements.txt          # Python dependencies
│   ├── .env.example             # Environment variables template
│   ├── .gitignore              # Git ignore rules
│   │
│   └── app/
│       ├── __init__.py
│       ├── config.py            # App configuration
│       ├── database.py          # Database connection
│       ├── models.py            # SQLModel database models
│       ├── schemas.py           # Pydantic request/response schemas
│       ├── auth.py              # JWT authentication utilities
│       │
│       └── routes/              # API route handlers
│           ├── __init__.py
│           ├── auth.py          # /auth/signup, /auth/login
│           ├── users.py         # /users/me
│           └── tasks.py         # /tasks CRUD endpoints
│
├── API_DOCUMENTATION.md          # Complete API documentation
├── PROJECT_STRUCTURE.md          # This file
└── README.md                     # Main project README

```

---

## Frontend Architecture

### Technology Choices

- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Type safety
- **React Navigation**: Navigation library (Stack + Bottom Tabs)
- **Axios**: HTTP client with interceptors
- **React Hook Form + Yup**: Form handling and validation
- **Expo SecureStore**: Secure token storage
- **React Native Toast**: User feedback

### Key Components

1. **AuthContext**: Global authentication state
   - Manages user login/logout
   - Stores JWT token
   - Provides auth state to entire app

2. **Axios Instance**: Centralized API client
   - Automatically adds JWT token to requests
   - Base URL configuration
   - Error handling

3. **Navigation**: Two-tier navigation
   - Auth Stack (Login, Signup)
   - Main Tabs (Dashboard, Profile)

### Screen Flow

```
App Start
    ↓
Check Token
    ↓
┌─────────────┬─────────────┐
│ No Token    │ Valid Token │
↓             ↓
Auth Stack    Main Tabs
│             │
├─ Login      ├─ Dashboard
└─ Signup     └─ Profile
```

---

## Backend Architecture

### Technology Choices

- **FastAPI**: Modern Python web framework
- **SQLModel**: SQL databases with Python type hints
- **python-jose**: JWT token handling
- **passlib + bcrypt**: Password hashing
- **Uvicorn**: ASGI server

### Layered Architecture

```
Request
    ↓
Routes (API endpoints)
    ↓
Auth Middleware (JWT validation)
    ↓
Business Logic
    ↓
Database (SQLModel ORM)
    ↓
Response
```

### Database Schema

```sql
User
├── id (PK)
├── name
├── email (unique)
├── password_hash
└── created_at

Task
├── id (PK)
├── title
├── description
├── status (enum)
├── user_id (FK → User.id)
├── created_at
└── updated_at
```

### API Routes

```
/auth
├── POST /signup
└── POST /login

/users
└── GET /me (protected)

/tasks (all protected)
├── GET /
├── GET /{id}
├── POST /
├── PUT /{id}
└── DELETE /{id}
```

---

## Data Flow

### Authentication Flow

```
1. User enters credentials
   ↓
2. Frontend sends POST /auth/login
   ↓
3. Backend validates credentials
   ↓
4. Backend generates JWT token
   ↓
5. Frontend stores token in SecureStore
   ↓
6. Frontend fetches user data (GET /users/me)
   ↓
7. User redirected to Dashboard
```

### Task Creation Flow

```
1. User fills task form
   ↓
2. Frontend validates input
   ↓
3. Frontend sends POST /tasks with JWT
   ↓
4. Backend validates token
   ↓
5. Backend creates task in database
   ↓
6. Backend returns task data
   ↓
7. Frontend updates UI
   ↓
8. Toast notification shown
```

---

## Security Implementation

### Frontend Security

- JWT tokens stored in Expo SecureStore (encrypted)
- Tokens automatically included in API requests
- Auto-logout on token expiration
- Form validation before submission
- No sensitive data in AsyncStorage

### Backend Security

- Passwords hashed with bcrypt (cost factor 12)
- JWT tokens with expiration (30 minutes)
- Protected routes require valid JWT
- User isolation (users can only access their own data)
- CORS configured for specific origins
- SQL injection prevention via ORM

---

## Environment Configuration

### Frontend (.env)

```
API_BASE_URL=http://localhost:8000
```

### Backend (.env)

```
DATABASE_URL=sqlite:///./todo.db
SECRET_KEY=<generated-secret-key>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

---

## Development Workflow

### Starting the Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload
```

### Starting the Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

---

## API Integration Points

### Frontend → Backend

| Frontend Action | API Endpoint | Method |
|----------------|--------------|--------|
| User signup | /auth/signup | POST |
| User login | /auth/login | POST |
| Get user info | /users/me | GET |
| Fetch tasks | /tasks | GET |
| Create task | /tasks | POST |
| Update task | /tasks/{id} | PUT |
| Delete task | /tasks/{id} | DELETE |

---

## State Management

### Frontend State

- **Global State**: AuthContext (user, token)
- **Local State**: Component state (forms, loading, etc.)
- **Persistent State**: SecureStore (JWT token)

### Backend State

- **Database**: SQLite (persistent)
- **Session**: Stateless (JWT-based)

---

## Error Handling

### Frontend

- Try-catch blocks around API calls
- Toast notifications for user feedback
- Form validation errors displayed inline
- Loading states during async operations

### Backend

- HTTP exception handling
- Validation errors (422)
- Authentication errors (401)
- Not found errors (404)
- Detailed error messages in development

---

## Testing Strategy

### Frontend Testing

- Manual testing via Expo Go
- Test on iOS simulator
- Test on Android emulator
- Test on physical devices

### Backend Testing

- Interactive API docs (Swagger UI)
- cURL commands
- Postman collection (optional)

---

## Deployment Considerations

### Frontend

- Build for iOS: `expo build:ios`
- Build for Android: `expo build:android`
- Update API_BASE_URL for production

### Backend

- Use PostgreSQL instead of SQLite
- Set strong SECRET_KEY
- Configure CORS for production domain
- Use environment variables
- Deploy to Railway, Render, or AWS

---

## Future Enhancements

- Task due dates
- Task priorities
- Task categories/tags
- Push notifications
- Offline support
- Task sharing
- File attachments
- Search functionality
- Dark mode
- Biometric authentication
