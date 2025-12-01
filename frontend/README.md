# Todo Mobile App - Frontend

A React Native mobile application for managing tasks with authentication.

## Tech Stack

- React Native (Expo managed workflow)
- React Navigation (Stack + Bottom Tabs)
- Axios for API calls
- React Hook Form + Yup validation
- Expo SecureStore for JWT token storage
- React Native Toast Message for UI feedback

## Features

- User authentication (Login/Signup)
- Task management (Create, Read, Update, Delete)
- Task status toggling (Pending/Completed)
- Pull-to-refresh functionality
- Task filtering by status
- Secure token storage
- Form validation

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your backend URL:
```
API_BASE_URL=http://localhost:8000
```

Note: For Android emulator, use `http://10.0.2.2:8000`
For iOS simulator, use `http://localhost:8000`
For physical device, use your computer's IP address

### Running the App

Start the Expo development server:
```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

## Project Structure

```
frontend/
├── App.tsx                 # Main app entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── api/              # API integration
│   │   ├── axios.ts      # Axios instance with interceptors
│   │   ├── auth.ts       # Authentication API calls
│   │   └── tasks.ts      # Task API calls
│   ├── context/          # React Context
│   │   └── AuthContext.tsx  # Authentication state management
│   ├── navigation/       # Navigation setup
│   │   └── AppNavigator.tsx # Stack and Tab navigation
│   └── screens/          # App screens
│       ├── LoginScreen.tsx
│       ├── SignupScreen.tsx
│       ├── DashboardScreen.tsx
│       └── ProfileScreen.tsx
```

## Screens

### 1. Login Screen
- Email and password fields
- Form validation
- Redirects to Dashboard on success
- Link to Signup screen

### 2. Signup Screen
- Name, email, password, and confirm password fields
- Form validation with Yup schema
- Auto-login after successful signup
- Link to Login screen

### 3. Dashboard Screen
- Displays list of user's tasks
- Create new task via modal
- Toggle task completion by tapping
- Pull-to-refresh functionality
- Filter tasks by status (All/Pending/Completed)
- Empty state message

### 4. Profile Screen
- Displays user information (name, email, ID)
- Logout button
- Clears stored token on logout

## API Integration

The app uses Axios with an interceptor that automatically adds the JWT token to all requests:

```typescript
Authorization: Bearer <token>
```

### Endpoints Used

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `GET /users/me` - Get current user
- `GET /tasks` - Get all tasks (with optional status filter)
- `POST /tasks` - Create new task
- `PUT /tasks/{id}` - Update task
- `DELETE /tasks/{id}` - Delete task

## Environment Variables

Create a `.env` file in the frontend directory:

```
API_BASE_URL=http://localhost:8000
```

## Error Handling

- All API calls include try-catch blocks
- Toast notifications for success/error feedback
- Form validation errors displayed inline
- Loading states for async operations

## Security

- JWT tokens stored securely using Expo SecureStore
- Passwords never stored locally
- Token automatically included in API requests
- Auto-logout on token expiration

## Screenshots

### Login Screen
![Login Screen](./screenshots/login.png)
- Clean, minimal design
- Email and password inputs
- Link to signup

### Signup Screen
![Signup Screen](./screenshots/signup.png)
- Name, email, password fields
- Form validation
- Link to login

### Dashboard Screen
![Dashboard Screen](./screenshots/dashboard.png)
- Task list with status indicators
- Filter buttons (All/Pending/Completed)
- Floating add button
- Pull-to-refresh

![Dashboard with Tasks](./screenshots/dashboard-with-tasks.png)
- Tasks displayed with completion status
- Tap to toggle completion

### Create Task Modal
![Create Task Modal](./screenshots/create-task-modal.png)
- Title and description inputs
- Create and cancel buttons

### Profile Screen
![Profile Screen](./screenshots/profile.png)
- User information display
- Logout button

> **Note**: To add screenshots, run the app and take screenshots, then save them in the `screenshots/` directory with the names shown above.

## Troubleshooting

### Cannot connect to backend
- Ensure backend is running on correct port
- Use correct IP address for your environment
- Check firewall settings

### Token issues
- Clear app data and re-login
- Check token expiration settings in backend

### Build errors
- Clear cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Notes

- App requires backend API to be running
- Tokens expire after 30 minutes (configurable in backend)
- Works on iOS, Android, and web (with limitations)
