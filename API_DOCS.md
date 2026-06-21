# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

### Register User
`POST /auth/register`
- Body: `{ name, email, password, role, college: { name, location } }`

### Login User
`POST /auth/login`
- Body: `{ email, password }`

### Get My Profile
`GET /auth/profile` (Private)

## Events

### Get All Events
`GET /events`
- Query Params: `category`, `search`, `college`

### Get Single Event
`GET /events/:id`

### Create Event
`POST /events` (Private/Admin)
- Body: `{ name, category, description, date, venue, poster, registrationFee, deadline, contactPerson: { name, email, phone } }`

### Update Event
`PUT /events/:id` (Private/Admin)

### Delete Event
`DELETE /events/:id` (Private/Admin)

## Registrations

### Register for Event
`POST /registrations` (Private/Student)
- Body: `{ eventId, details: { yearOfStudy, department } }`

### Get My Registrations
`GET /registrations/my` (Private/Student)

### Get Event Registrations
`GET /registrations/event/:eventId` (Private/Admin)

## Super Admin

### Get Platform Stats
`GET /admin/stats` (Private/SuperAdmin)

### Get All Users
`GET /admin/users` (Private/SuperAdmin)
