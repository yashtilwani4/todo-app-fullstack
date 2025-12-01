#!/bin/bash

# Todo App - Complete cURL Examples
# Make sure the backend is running at http://localhost:8000

BASE_URL="http://localhost:8000"

echo "=== Todo App API Testing ==="
echo ""

# 1. SIGNUP
echo "1. Creating new user..."
SIGNUP_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }')

echo "$SIGNUP_RESPONSE"
TOKEN=$(echo "$SIGNUP_RESPONSE" | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"
echo ""

# 2. LOGIN (alternative)
echo "2. Login with existing user..."
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }')

echo "$LOGIN_RESPONSE"
echo ""

# 3. GET CURRENT USER
echo "3. Getting current user info..."
curl -s -X GET "$BASE_URL/users/me" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 4. CREATE TASK
echo "4. Creating a new task..."
TASK_RESPONSE=$(curl -s -X POST "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, eggs, bread"
  }')

echo "$TASK_RESPONSE"
TASK_ID=$(echo "$TASK_RESPONSE" | grep -o '"id":[0-9]*' | cut -d':' -f2)
echo "Created task ID: $TASK_ID"
echo ""

# 5. GET ALL TASKS
echo "5. Getting all tasks..."
curl -s -X GET "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 6. CREATE ANOTHER TASK
echo "6. Creating another task..."
curl -s -X POST "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Finish project",
    "description": "Complete the todo app"
  }'
echo ""
echo ""

# 7. GET PENDING TASKS
echo "7. Getting pending tasks only..."
curl -s -X GET "$BASE_URL/tasks?status=Pending" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 8. UPDATE TASK STATUS
echo "8. Updating task status to Completed..."
curl -s -X PUT "$BASE_URL/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Completed"
  }'
echo ""
echo ""

# 9. GET COMPLETED TASKS
echo "9. Getting completed tasks..."
curl -s -X GET "$BASE_URL/tasks?status=Completed" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 10. UPDATE TASK TITLE
echo "10. Updating task title and description..."
curl -s -X PUT "$BASE_URL/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and cook dinner",
    "description": "Milk, eggs, bread, chicken, vegetables"
  }'
echo ""
echo ""

# 11. GET SINGLE TASK
echo "11. Getting single task..."
curl -s -X GET "$BASE_URL/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 12. DELETE TASK
echo "12. Deleting task..."
curl -s -X DELETE "$BASE_URL/tasks/$TASK_ID" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# 13. VERIFY DELETION
echo "13. Verifying task was deleted..."
curl -s -X GET "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

echo "=== Testing Complete ==="
