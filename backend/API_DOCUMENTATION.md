# Blink Adventures India - API Documentation

## Base URL
```
http://localhost:5000
```

---

## 📋 TABLE OF CONTENTS
1. [Users Endpoints](#users-endpoints)
2. [Trips Endpoints](#trips-endpoints)
3. [Bookings Endpoints](#bookings-endpoints)
4. [Contacts Endpoints](#contacts-endpoints)
5. [Response Format](#response-format)

---

## 👥 USERS ENDPOINTS

### 1. Register User
**POST** `/api/users/register`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 2. Login User
**POST** `/api/users/login`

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
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 3. Get All Users
**GET** `/api/users`

**Response (200):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "role": "user",
      "createdAt": "2024-07-01T10:30:00Z"
    }
  ]
}
```

---

### 4. Get User by ID
**GET** `/api/users/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "role": "user",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 5. Update User
**PUT** `/api/users/:id`

**Request Body:**
```json
{
  "fullName": "Jane Doe",
  "phone": "9876543211",
  "profileImage": "https://example.com/image.jpg"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "Jane Doe",
    "email": "john@example.com",
    "phone": "9876543211",
    "role": "user",
    "profileImage": "https://example.com/image.jpg",
    "updatedAt": "2024-07-01T11:30:00Z"
  }
}
```

---

### 6. Delete User
**DELETE** `/api/users/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## 🏔️ TRIPS ENDPOINTS

### 1. Get All Trips
**GET** `/api/trips`

**Query Parameters (optional):**
- `tripType`: adventure, beach, mountain, cultural, wellness, wildlife
- `difficulty`: easy, moderate, challenging
- `priceMin`: minimum price
- `priceMax`: maximum price

**Response (200):**
```json
{
  "success": true,
  "message": "Trips retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Manali Mountain Adventure",
      "slug": "manali-mountain-adventure",
      "location": "Manali",
      "state": "Himachal Pradesh",
      "duration": 5,
      "price": 25000,
      "discountPrice": 20000,
      "tripType": "mountain",
      "difficulty": "moderate",
      "maxPeople": 20,
      "rating": 4.5,
      "totalReviews": 150,
      "overview": "Experience the breathtaking beauty of Manali...",
      "status": "active",
      "createdAt": "2024-07-01T10:30:00Z"
    }
  ]
}
```

---

### 2. Get Trip by ID
**GET** `/api/trips/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Trip retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Manali Mountain Adventure",
    "slug": "manali-mountain-adventure",
    "location": "Manali",
    "state": "Himachal Pradesh",
    "duration": 5,
    "price": 25000,
    "discountPrice": 20000,
    "tripType": "mountain",
    "difficulty": "moderate",
    "maxPeople": 20,
    "startDates": ["2024-08-01T00:00:00Z", "2024-08-15T00:00:00Z"],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival & City Tour",
        "description": "Arrive and explore Manali city",
        "location": "Manali",
        "activities": ["Shopping", "Local food", "Temple visit"]
      }
    ],
    "inclusions": ["Accommodation", "Meals", "Transport"],
    "exclusions": ["Travel Insurance", "Personal expenses"],
    "galleryImages": ["url1", "url2", "url3"],
    "featuredImage": "url",
    "rating": 4.5,
    "totalReviews": 150,
    "overview": "Experience the breathtaking beauty of Manali...",
    "cancellationPolicy": "Free cancellation up to 7 days",
    "status": "active",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 3. Create Trip (Admin)
**POST** `/api/trips`

**Request Body:**
```json
{
  "title": "Manali Mountain Adventure",
  "location": "Manali",
  "state": "Himachal Pradesh",
  "duration": 5,
  "price": 25000,
  "discountPrice": 20000,
  "tripType": "mountain",
  "difficulty": "moderate",
  "maxPeople": 20,
  "startDates": ["2024-08-01", "2024-08-15"],
  "itinerary": [
    {
      "day": 1,
      "title": "Arrival & City Tour",
      "description": "Arrive and explore Manali",
      "activities": ["Shopping", "Local food"]
    }
  ],
  "inclusions": ["Accommodation", "Meals"],
  "exclusions": ["Travel Insurance"],
  "galleryImages": ["url1", "url2"],
  "featuredImage": "url",
  "overview": "Experience the breathtaking beauty of Manali",
  "cancellationPolicy": "Free cancellation up to 7 days"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Trip created successfully",
  "data": { /* Trip object */ }
}
```

---

### 4. Update Trip (Admin)
**PUT** `/api/trips/:id`

**Request Body:** (Any field that needs updating)
```json
{
  "price": 22000,
  "discountPrice": 18000,
  "status": "inactive"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Trip updated successfully",
  "data": { /* Updated trip object */ }
}
```

---

### 5. Delete Trip (Admin)
**DELETE** `/api/trips/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Trip deleted successfully"
}
```

---

## 📅 BOOKINGS ENDPOINTS

### 1. Get All Bookings
**GET** `/api/bookings`

**Response (200):**
```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "user": {
        "_id": "507f1f77bcf86cd799439011",
        "fullName": "John Doe",
        "email": "john@example.com"
      },
      "trip": {
        "_id": "507f1f77bcf86cd799439012",
        "title": "Manali Mountain Adventure"
      },
      "numberOfPeople": 3,
      "totalAmount": 60000,
      "bookingStatus": "confirmed",
      "paymentStatus": "completed",
      "paymentId": "pay_123456",
      "travelDate": "2024-08-01T00:00:00Z",
      "createdAt": "2024-07-01T10:30:00Z"
    }
  ]
}
```

---

### 2. Get Booking by ID
**GET** `/api/bookings/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Booking retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "user": { /* User object */ },
    "trip": { /* Trip object */ },
    "numberOfPeople": 3,
    "totalAmount": 60000,
    "bookingStatus": "confirmed",
    "paymentStatus": "completed",
    "paymentId": "pay_123456",
    "travelDate": "2024-08-01T00:00:00Z",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 3. Create Booking
**POST** `/api/bookings`

**Request Body:**
```json
{
  "user": "507f1f77bcf86cd799439011",
  "trip": "507f1f77bcf86cd799439012",
  "numberOfPeople": 3,
  "totalAmount": 60000,
  "travelDate": "2024-08-01"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": { /* Booking object */ }
}
```

---

### 4. Update Booking
**PUT** `/api/bookings/:id`

**Request Body:**
```json
{
  "bookingStatus": "confirmed",
  "paymentStatus": "completed",
  "paymentId": "pay_123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Booking updated successfully",
  "data": { /* Updated booking object */ }
}
```

---

### 5. Delete Booking
**DELETE** `/api/bookings/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

---

## 📧 CONTACTS ENDPOINTS

### 1. Get All Contacts (Admin)
**GET** `/api/contacts`

**Response (200):**
```json
{
  "success": true,
  "message": "Contacts retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "phone": "9876543212",
      "subject": "Trip Inquiry",
      "message": "I want more information about the Manali trip...",
      "createdAt": "2024-07-01T10:30:00Z"
    }
  ]
}
```

---

### 2. Create Contact Message
**POST** `/api/contacts`

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "9876543212",
  "subject": "Trip Inquiry",
  "message": "I want more information about the Manali trip. Can you provide details?"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "9876543212",
    "subject": "Trip Inquiry",
    "message": "I want more information about the Manali trip...",
    "createdAt": "2024-07-01T10:30:00Z"
  }
}
```

---

### 3. Delete Contact
**DELETE** `/api/contacts/:id`

**Response (200):**
```json
{
  "success": true,
  "message": "Contact deleted successfully"
}
```

---

## 📊 RESPONSE FORMAT

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* Response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error Type",
  "message": "Error description"
}
```

### Validation Error Response
```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": "Invalid email format",
    "password": "Password must be at least 6 characters"
  }
}
```

---

## 🔐 HTTP Status Codes

- **200** - OK
- **201** - Created
- **400** - Bad Request (Validation Error)
- **401** - Unauthorized
- **404** - Not Found
- **409** - Conflict (Duplicate Resource)
- **500** - Server Error

---

## 🚀 NEXT STEPS

1. **Add JWT Authentication Middleware**
2. **Add Authorization Checks (Admin/User roles)**
3. **Add Request Validation Schemas**
4. **Add Rate Limiting**
5. **Add Pagination for List Endpoints**
6. **Add File Upload for Trip Images**
7. **Add Payment Gateway Integration**
8. **Add Email Notifications**
9. **Add Logging System**
10. **Add API Documentation with Swagger**

---

**API Version:** 1.0.0  
**Last Updated:** 2024-07-01
