# Vora Backend

Backend API for **Vora**, a social media platform designed to allow users to create accounts, authenticate securely, manage profiles, and interact with other users.

## 🚀 Features

- User registration and login
- JWT-based authentication
- Secure password handling
- HTTP-only authentication cookies
- User profile management
- Protected API routes
- MongoDB database integration
- RESTful API architecture
- Error handling and validation

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Backend framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Cookie-based authentication**

## 📁 Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── userController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   └── userModel.js
│
├── routes/
│   └── userRoutes.js
│
├── utils/
│   └── generateToken.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
