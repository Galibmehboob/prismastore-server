# API Documentation

Base URL:

http://localhost:5000/api

---

## Authentication

### Register

POST /auth/register

Request:

{
"name": "Galib",
"email": "galib@example.com",
"password": "123456"
}

Response:

{
"success": true,
"message": "Registration successful",
"data": {}
}

Status:
201 - Created
400 - Bad Request

---

### Login

POST /auth/login

Request:

{
"email": "galib@example.com",
"password": "123456"
}

Response:

{
"success": true,
"message": "Login successful",
"data": {
"token": "JWT_TOKEN",
"user": {}
}
}

Status:
200 - Success
401 - Unauthorized

---

# Users

### Get All Users

GET /users

Status:
200 - Success

---

### Get User

GET /users/:id

Status:
200 - Success
404 - Not Found

---

### Update User

PATCH /users/:id

Request:

{
"name": "Updated Name"
}

Status:
200 - Success

---

### Delete User

DELETE /users/:id

Status:
200 - Success

---

# Categories

### Create Category

POST /categories

Request:

{
"name": "Electronics"
}

Status:
201 - Created

---

### Get Categories

GET /categories

Status:
200 - Success

---

### Get Category

GET /categories/:id

Status:
200 - Success
404 - Not Found

---

### Update Category

PATCH /categories/:id

Request:

{
"name": "Updated Category"
}

Status:
200 - Success

---

### Delete Category

DELETE /categories/:id

Status:
200 - Success

---

# Products

### Create Product

POST /products

Authorization:

Bearer JWT_TOKEN

Request:

{
"name": "Laptop",
"description": "A simple laptop",
"price": 50000,
"image": "https://example.com/laptop.jpg",
"categoryId": 1
}

Status:
201 - Created
401 - Unauthorized

---

### Get Products

GET /products

Status:
200 - Success

---

### Get Product

GET /products/:id

Status:
200 - Success
404 - Not Found

---

### Update Product

PATCH /products/:id

Authorization:

Bearer JWT_TOKEN

Request:

{
"name": "Updated Laptop",
"price": 55000
}

Status:
200 - Success
401 - Unauthorized

---

### Delete Product

DELETE /products/:id

Authorization:

Bearer JWT_TOKEN

Status:
200 - Success
401 - Unauthorized

---

# Reviews

### Create Review

POST /reviews

Authorization:

Bearer JWT_TOKEN

Request:

{
"rating": 5,
"comment": "Excellent product",
"userId": 2,
"productId": 1
}

Status:
201 - Created
401 - Unauthorized

---

### Get Reviews

GET /reviews

Status:
200 - Success

---

### Get Review

GET /reviews/:id

Status:
200 - Success
404 - Not Found

---

### Update Review

PATCH /reviews/:id

Authorization:

Bearer JWT_TOKEN

Request:

{
"rating": 4,
"comment": "Very good"
}

Status:
200 - Success
401 - Unauthorized

---

### Delete Review

DELETE /reviews/:id

Authorization:

Bearer JWT_TOKEN

Status:
200 - Success
401 - Unauthorized
