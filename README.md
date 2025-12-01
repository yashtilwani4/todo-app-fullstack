# Todo App - Full Stack Mobile Application

A complete full-stack Todo application with React Native mobile frontend and FastAPI backend.

## 🚀 Features

### Frontend (React Native)
- User authentication (Login/Signup)
- Task management (Create, Read, Update, Delete)
- Task status toggling
- Pull-to-refresh
- Task filtering by status
- Secure JWT token storage
- Form validation
- Toast notifications

### Backend (FastAPI)
- RESTful API
- JWT authentication
- Password hashing with bcrypt
- SQLModel ORM
- CORS enabled
- Interactive API documentation
- User-specific task isolation

## 📁 Project Structure

```
todo-app/
├── frontend/          # React Native mobile app
│   ├── src/
│   │   ├── api/      # API integration
│   │   ├── context/  # State management
│   │   ├── navigation/
│   │   └── screens/
│   └── README.md
│
├── backend/           # FastAPI server
│   ├── app/
│   │   ├── routes/   # API endpoints
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── auth.py
│   └── README.md
│
├── API_DOCUMENTATION.md
└── PROJECT_STRUCTURE.md
```

## 🛠️ Tech Stack

### Frontend
- React Native (Expo)
- TypeScript
- React Navigation
- Axios
- React Hook Form + Yup
- Expo SecureStore

### Backend
- FastAPI
- SQLModel
- python-jose (JWT)
- passlib + bcrypt
- SQLite (dev)

## 🚦 Quick Start

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Setup environment:
```bash
cp .env.example .env
# Edit .env and set SECRET_KEY
```

5. Run server:
```bash
uvicorn main:app --reload
```

Server runs at: http://localhost:8000
API Docs: http://localhost:8000/docs

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Setup environment:
```bash
cp .env.example .env
# Edit .env and set API_BASE_URL
```

4. Start Expo:
```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- Scan QR code for physical device

## 📱 Screens

1. **Login Screen** - Email/password authentication
2. **Signup Screen** - New user registration
3. **Dashboard Screen** - Task list with filters
4. **Profile Screen** - User info and logout

## 📸 Screenshots

### Mobile App Screens

<table>
  <tr>
    <td><img src="./frontend/screenshots/login.png" alt="Login Screen" width="200"/></td>
    <td><img src="./frontend/screenshots/signup.png" alt="Signup Screen" width="200"/></td>
    <td><img src="./frontend/screenshots/dashboard.png" alt="Dashboard" width="200"/></td>
  </tr>
  <tr>
    <td align="center"><b>Login Screen</b></td>
    <td align="center"><b>Signup Screen</b></td>
    <td align="center"><b>Dashboard</b></td>
  </tr>
  <tr>
    <td><img src="./frontend/screenshots/create-task-modal.png" alt="Create Task" width="200"/></td>
    <td><img src="./frontend/screenshots/dashboard-with-tasks.png" alt="Tasks List" width="200"/></td>
    <td><img src="./frontend/screenshots/profile.png" alt="Profile Screen" width="200"/></td>
  </tr>
  <tr>
    <td align="center"><b>Create Task Modal</b></td>
    <td align="center"><b>Tasks List</b></td>
    <td align="center"><b>Profile Screen</b></td>
  </tr>
</table>

> **Note**: To add actual screenshots, run the app and capture screens, then save them in `frontend/screenshots/` directory.

## 🔐 Authentication

- JWT token-based authentication
- Tokens stored securely in Expo SecureStore
- 30-minute token expiration (configurable)
- Automatic token inclusion in API requests

## 📡 API Endpoints

```
POST   /auth/signup       - Create new user
POST   /auth/login        - Login user
GET    /users/me          - Get current user
GET    /tasks             - Get all tasks
GET    /tasks/{id}        - Get single task
POST   /tasks             - Create task
PUT    /tasks/{id}        - Update task
DELETE /tasks/{id}        - Delete task
```

See `API_DOCUMENTATION.md` for complete details.

## 🧪 Testing

### Backend
Visit http://localhost:8000/docs for interactive API testing

### Frontend
Run on iOS/Android simulators or physical devices via Expo Go

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL=sqlite:///./todo.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```
API_BASE_URL=http://localhost:8000
```

Note: Use `http://10.0.2.2:8000` for Android emulator

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Secure token storage
- User data isolation
- CORS configuration
- Input validation

## 📚 Documentation

- `README.md` - This file (overview)
- `frontend/README.md` - Frontend setup and details
- `backend/README.md` - Backend setup and details
- `API_DOCUMENTATION.md` - Complete API reference
- `PROJECT_STRUCTURE.md` - Architecture details

## 🐛 Troubleshooting

### Cannot connect to backend
- Ensure backend is running
- Check API_BASE_URL in frontend .env
- Use correct IP for your environment

### Token issues
- Clear app data and re-login
- Check token expiration settings

### Build errors
- Clear Expo cache: `expo start -c`
- Reinstall: `rm -rf node_modules && npm install`

## 📦 Dependencies

### Frontend
- expo ~50.0.0
- react-native 0.73.0
- @react-navigation/native ^6.1.9
- axios ^1.6.2
- react-hook-form ^7.49.2
- yup ^1.3.3

### Backend
- fastapi 0.109.0
- uvicorn 0.27.0
- sqlmodel 0.0.14
- python-jose 3.3.0
- passlib 1.7.4

## 🚀 Deployment

### Frontend
```bash
expo build:ios
expo build:android
```

### Backend
- Use PostgreSQL for production
- Set strong SECRET_KEY
- Configure CORS for production domain
- Deploy to Railway, Render, or AWS

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

## 📧 Support

For issues or questions, refer to the documentation files or create an issue.

---

**Ready to use!** Follow the Quick Start guide above to get running in minutes.
