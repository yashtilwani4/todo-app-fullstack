# Todo App - Complete API Documentation

## Base URL
```
http://localhost:8000
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Endpoints

### 1. User Signup
**POST** `/auth/signup`

Create a new user account and receive an access token.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Errors:**
- 400: Email already registered
- 422: Validation error

---

### 2. User Login
**POST** `/auth/login`

Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Errors:**
- 401: Invalid credentials
- 422: Validation error

---

### 3. Get Current User
**GET** `/users/me`

Get the currently authenticated user's information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-01T00:00:00"
}
```

**Errors:**
- 401: Unauthorized (invalid or missing token)

---

### 4. Get All Tasks
**GET** `/tasks`

Get all tasks for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (Pending, In Progress, Completed)

**Examples:**
```
GET /tasks
GET /tasks?status=Pending
GET /tasks?status=Completed
```

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "status": "Pending",
    "user_id": 1,
    "created_at": "2024-01-01T10:00:00",
    "updated_at": "2024-01-01T10:00:00"
  },
  {
    "id": 2,
    "title": "Finish project",
    "description": null,
    "status": "In Progress",
    "user_id": 1,
    "created_at": "2024-01-01T11:00:00",
    "updated_at": "2024-01-01T11:30:00"
  }
]
```

**Errors:**
- 401: Unauthorized

---

### 5. Get Single Task
**GET** `/tasks/{task_id}`

Get a specific task by ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Pending",
  "user_id": 1,
  "created_at": "2024-01-01T10:00:00",
  "updated_at": "2024-01-01T10:00:00"
}
```

**Errors:**
- 401: Unauthorized
- 404: Task not found

---

### 6. Create Task
**POST** `/tasks`

Create a new task.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Note:** `description` is optional

**Response (200):**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "Pending",
  "user_id": 1,
  "created_at": "2024-01-01T10:00:00",
  "updated_at": "2024-01-01T10:00:00"
}
```

**Errors:**
- 401: Unauthorized
- 422: Validation error (missing title)

---

### 7. Update Task
**PUT** `/tasks/{task_id}`

Update an existing task.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body (all fields optional):**
```json
{
  "title": "Buy groceries and cook",
  "description": "Updated description",
  "status": "Completed"
}
```

**Status Options:**
- "Pending"
- "In Progress"
- "Completed"

**Response (200):**
```json
{
  "id": 1,
  "title": "Buy groceries and cook",
  "description": "Updated description",
  "status": "Completed",
  "user_id": 1,
  "created_at": "2024-01-01T10:00:00",
  "updated_at": "2024-01-01T15:00:00"
}
```

**Errors:**
- 401: Unauthorized
- 404: Task not found
- 422: Validation error

---

### 8. Delete Task
**DELETE** `/tasks/{task_id}`

Delete a task.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

**Errors:**
- 401: Unauthorized
- 404: Task not found

---

## Complete cURL Examples

### Workflow Example

```bash
# 1. Signup
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Save the access_token from response

# 2. Login (if needed)
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# 3. Get current user
TOKEN="your_token_here"
curl -X GET http://localhost:8000/users/me \
  -H "Authorization: Bearer $TOKEN"

# 4. Create a task
curl -X POST http://localhost:8000/tasks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  }'

# 5. Get all tasks
curl -X GET http://localhost:8000/tasks \
  -H "Authorization: Bearer $TOKEN"

# 6. Get pending tasks only
curl -X GET "http://localhost:8000/tasks?status=Pending" \
  -H "Authorization: Bearer $TOKEN"

# 7. Update task status
curl -X PUT http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Completed"
  }'

# 8. Update task title and description
curl -X PUT http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and cook dinner",
    "description": "Milk, eggs, bread, chicken"
  }'

# 9. Get specific task
curl -X GET http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer $TOKEN"

# 10. Delete task
curl -X DELETE http://localhost:8000/tasks/1 \
  -H "Authorization: Bearer $TOKEN"
```

---

## Error Response Format

All errors follow this format:

```json
{
  "detail": "Error message here"
}
```

### Common HTTP Status Codes

- **200 OK**: Request successful
- **400 Bad Request**: Invalid request data
- **401 Unauthorized**: Missing or invalid authentication token
- **404 Not Found**: Resource not found
- **422 Unprocessable Entity**: Validation error
- **500 Internal Server Error**: Server error

---

## Authentication Flow

1. User signs up or logs in
2. Server returns JWT access token
3. Client stores token securely (SecureStore in React Native)
4. Client includes token in Authorization header for all protected requests
5. Token expires after 30 minutes (configurable)
6. User must login again after expiration

---

## Task Status Values

Tasks can have one of three statuses:
- **Pending**: Task not started
- **In Progress**: Task in progress
- **Completed**: Task finished

---

## Notes

- All timestamps are in UTC
- Tokens expire after 30 minutes by default
- Users can only access their own tasks
- Email must be unique
- Password minimum length is 6 characters
- Task title is required, description is optional
