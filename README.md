# MongoDB CRUD Application

This is a simple CRUD (Create, Read, Update, Delete) application built with Node.js, Express, and MongoDB using Mongoose ODM.

## Features

- Create, Read, Update, and Delete users
- RESTful API design
- MongoDB integration with Mongoose

## Prerequisites

- Node.js installed
- MongoDB installed and running locally, or access to a MongoDB Atlas cluster

## MongoDB Setup Options

### Option 1: Local MongoDB Installation

1. Download and install MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. During installation, ensure the MongoDB service is set to start automatically
3. Verify the service is running in Windows Services

### Option 2: MongoDB Atlas (Cloud Database)

1. Sign up for a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Configure database access and network permissions
4. Update the `.env` file with your Atlas connection string

See `MONGODB_SETUP.md` for detailed step-by-step instructions.

## Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```

## Configuration

Create a `.env` file in the root directory with the following variables:
```
PORT=3000
# For local MongoDB installation:
MONGODB_URI=mongodb://localhost:27017/foodordering
# For MongoDB Atlas, uncomment and update the line below:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/foodordering
```

## Running the Application

To start the server in production mode:
```
npm start
```

To start the server in development mode with nodemon:
```
npm run dev
```

## API Endpoints

### User Routes

- `POST /users` - Create a new user
- `GET /users` - Get all users
- `GET /users/:id` - Get a specific user by ID
- `PATCH /users/:id` - Update a specific user by ID
- `DELETE /users/:id` - Delete a specific user by ID

### User Schema

```javascript
{
  name: String,     // Required
  email: String,    // Required, Unique
  age: Number,      // Optional
  createdAt: Date   // Auto-generated
}
```

## Examples

### Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}'
```

### Get All Users
```bash
curl http://localhost:3000/users
```

### Get a Specific User
```bash
curl http://localhost:3000/users/{userId}
```

### Update a User
```bash
curl -X PATCH http://localhost:3000/users/{userId} \
  -H "Content-Type: application/json" \
  -d '{"age":31}'
```

### Delete a User
```bash
curl -X DELETE http://localhost:3000/users/{userId}
```