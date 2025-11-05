# SlotSwapper
SlotSwapper is a peer-to-peer time-slot scheduling application.

# 🔄 SlotSwapper

<div align="center">

![SlotSwapper Logo](https://img.shields.io/badge/SlotSwapper-P2P%20Scheduling-blueviolet?style=for-the-badge)

**A modern peer-to-peer time slot exchange platform built with the MERN stack**

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API](#-api-documentation) • [Contributing](#-contributing)

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Deployment](#-deployment)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About

**SlotSwapper** is a revolutionary peer-to-peer scheduling application that allows users to exchange time slots with each other. Whether you need to swap a meeting time, change a workout schedule, or exchange appointment slots, SlotSwapper makes it seamless and secure.

### The Problem
Traditional scheduling is rigid - once you book a time slot, you're stuck with it unless you cancel entirely. Coordinating swaps with others manually is time-consuming and error-prone.

### The Solution
SlotSwapper creates a marketplace where users can:
- Mark their busy slots as "swappable"
- Browse available slots from other users
- Request swaps with one click
- Accept or reject incoming swap requests
- Have the system automatically handle the exchange

---

## ✨ Features

### Core Functionality
- 🔐 **Secure Authentication** - JWT-based authentication with password hashing
- 📅 **Calendar Management** - Create, view, and manage your time slots
- 🔄 **Slot Swapping** - Exchange time slots with other users
- 🛒 **Marketplace** - Browse all available swappable slots
- 🔔 **Request Management** - Track incoming and outgoing swap requests
- ⚡ **Real-time Updates** - Instant UI updates after swap operations

### User Experience
- 🎨 **Modern Glassmorphism UI** - Beautiful, contemporary design
- 🌈 **Gradient Animations** - Smooth, eye-catching transitions
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🎭 **Intuitive Interface** - Easy to learn and use
- ⚙️ **Status Management** - Clear visual indicators for slot states

### Technical Features
- 🔒 **Atomic Transactions** - MongoDB sessions ensure data consistency
- 🚀 **RESTful API** - Clean, well-documented endpoints
- 💾 **Data Validation** - Input validation on both client and server
- 🛡️ **Error Handling** - Comprehensive error management
- 📊 **Optimized Queries** - Indexed database fields for performance

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend
- **Node.js 20.x** - JavaScript runtime
- **Express.js 4.18** - Web framework
- **MongoDB 7.x** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcrypt.js** - Password hashing

### DevOps & Tools
- **Nodemon** - Development server
- **dotenv** - Environment variable management
- **CORS** - Cross-Origin Resource Sharing

---

## 🏗️ Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │         │                 │         │                 │
│   React SPA     │ ◄─────► │  Express API    │ ◄─────► │    MongoDB      │
│   (Frontend)    │  HTTP   │   (Backend)     │  Query  │   (Database)    │
│                 │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
       │                            │
       │                            │
       ▼                            ▼
  JWT Storage              Authentication Layer
  Local State              Business Logic
  API Calls                Data Validation
```

### Data Flow

1. **User Authentication**
   ```
   User → Signup/Login → JWT Token → Stored in localStorage → API Headers
   ```

2. **Event Creation**
   ```
   User → Create Event Form → POST /api/events → MongoDB → Response → UI Update
   ```

3. **Swap Request Flow**
   ```
   User A → Select Slot → Choose Own Slot → POST /swap-request → 
   Both slots → SWAP_PENDING → Notification to User B →
   User B → Accept/Reject → POST /swap-response/:id →
   Transaction → Ownership Swap → Both calendars updated
   ```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/slotswapper.git
cd slotswapper
```

#### 2. Setup Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add the following to `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/slotswapper
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
AUTH0_DOMAIN=your-tenant.auth0.com
AUTH0_AUDIENCE=https://slotswapper-api
```

#### 3. Setup Frontend

```bash
# Navigate to frontend directory (from root)
cd ../frontend

# Install dependencies
npm install

# Create .env file
touch .env
```

Add the following to `frontend/.env`:

```env
REACT_APP_AUTH0_DOMAIN=your-tenant.auth0.com
REACT_APP_AUTH0_CLIENT_ID=your-client-id
REACT_APP_AUTH0_AUDIENCE=https://slotswapper-api
REACT_APP_API_URL=http://localhost:5000/api
```

#### 4. Start MongoDB

```bash
# On macOS/Linux
mongod

# On Windows (if installed as service)
net start MongoDB

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will open automatically at `http://localhost:3000` 🎉

---

## 💻 Usage

### 1. **Sign Up / Log In**
- Navigate to `http://localhost:3000`
- Click "Sign Up" to create a new account
- Or "Log In" if you already have an account

### 2. **Create Events**
- Go to "Calendar" view
- Click "New Event" button
- Fill in the event details:
  - Title (e.g., "Team Meeting")
  - Start time
  - End time
  - Description (optional)
- Click "Create"

### 3. **Make Slots Swappable**
- Find an event in your calendar
- Click "Make Swappable" button
- The slot is now visible in the marketplace

### 4. **Browse Marketplace**
- Click "Marketplace" in the navigation
- View all available swappable slots from other users
- See details: title, time, duration, owner

### 5. **Request a Swap**
- In the marketplace, click "Request Swap" on a desired slot
- Select one of your own swappable slots to offer
- Click to confirm the swap request

### 6. **Manage Swap Requests**
- Click "Requests" in the navigation
- View "Incoming" requests from others
- View "Outgoing" requests you've sent
- Accept or reject incoming requests

### 7. **Complete the Swap**
- When a request is accepted:
  - Both slots automatically exchange ownership
  - Both users' calendars are updated
  - Slots return to "BUSY" status

---

## 📚 API Documentation

### Authentication Endpoints

#### Sign Up
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Log In
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Event Endpoints

All event endpoints require authentication via Bearer token.

#### Get User's Events
```http
GET /api/events
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Team Meeting",
    "startTime": "2024-11-20T10:00:00.000Z",
    "endTime": "2024-11-20T11:00:00.000Z",
    "status": "BUSY",
    "userId": "507f1f77bcf86cd799439012",
    "description": "Weekly team sync"
  }
]
```

#### Create Event
```http
POST /api/events
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Lunch Break",
  "startTime": "2024-11-20T12:00:00.000Z",
  "endTime": "2024-11-20T13:00:00.000Z",
  "description": "Midday break"
}

Response: 201 Created
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Lunch Break",
  "startTime": "2024-11-20T12:00:00.000Z",
  "endTime": "2024-11-20T13:00:00.000Z",
  "status": "BUSY",
  "userId": "507f1f77bcf86cd799439012",
  "description": "Midday break"
}
```

#### Update Event Status
```http
PATCH /api/events/:id/status
Authorization: Bearer {token}
Content-Type: application/json

{
  "status": "SWAPPABLE"
}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "Lunch Break",
  "status": "SWAPPABLE",
  ...
}
```

#### Delete Event
```http
DELETE /api/events/:id
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Event deleted"
}
```

### Swap Endpoints

#### Get Swappable Slots
```http
GET /api/swappable-slots
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Focus Block",
    "startTime": "2024-11-20T14:00:00.000Z",
    "endTime": "2024-11-20T15:00:00.000Z",
    "status": "SWAPPABLE",
    "userId": {
      "_id": "507f1f77bcf86cd799439015",
      "name": "Jane Smith",
      "email": "jane@example.com"
    }
  }
]
```

#### Create Swap Request
```http
POST /api/swap-request
Authorization: Bearer {token}
Content-Type: application/json

{
  "mySlotId": "507f1f77bcf86cd799439013",
  "theirSlotId": "507f1f77bcf86cd799439014"
}

Response: 201 Created
{
  "_id": "507f1f77bcf86cd799439016",
  "requesterId": {...},
  "requesterSlotId": {...},
  "targetUserId": {...},
  "targetSlotId": {...},
  "status": "PENDING",
  "createdAt": "2024-11-20T10:00:00.000Z"
}
```

#### Respond to Swap Request
```http
POST /api/swap-response/:requestId
Authorization: Bearer {token}
Content-Type: application/json

{
  "accepted": true
}

Response: 200 OK
{
  "_id": "507f1f77bcf86cd799439016",
  "status": "ACCEPTED",
  ...
}
```

#### Get Incoming Requests
```http
GET /api/swap-requests/incoming
Authorization: Bearer {token}

Response: 200 OK
[
  {
    "_id": "507f1f77bcf86cd799439016",
    "requesterId": {...},
    "requesterSlotId": {...},
    "targetSlotId": {...},
    "status": "PENDING"
  }
]
```

#### Get Outgoing Requests
```http
GET /api/swap-requests/outgoing
Authorization: Bearer {token}

Response: 200 OK
[...]
```

### Error Responses

All endpoints may return the following error responses:

```http
400 Bad Request
{
  "error": "Validation error message"
}

401 Unauthorized
{
  "error": "No token provided" | "Invalid token"
}

404 Not Found
{
  "error": "Resource not found"
}

500 Internal Server Error
{
  "error": "Server error"
}
```

---

## 📁 Project Structure

```
slotswapper/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── middleware/
│   │   │   └── auth.js               # JWT authentication middleware
│   │   ├── models/
│   │   │   ├── User.js               # User schema
│   │   │   ├── Event.js              # Event/slot schema
│   │   │   └── SwapRequest.js        # Swap request schema
│   │   ├── routes/
│   │   │   ├── auth.js               # Authentication routes
│   │   │   ├── events.js             # Event CRUD routes
│   │   │   └── swaps.js              # Swap logic routes
│   │   └── server.js                 # Express app entry point
│   ├── .env                          # Environment variables
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── SignupForm.jsx
│   │   │   ├── Calendar/
│   │   │   │   ├── CalendarView.jsx
│   │   │   │   └── EventCard.jsx
│   │   │   ├── Marketplace/
│   │   │   │   ├── MarketplaceView.jsx
│   │   │   │   └── SlotCard.jsx
│   │   │   ├── Swaps/
│   │   │   │   ├── SwapRequestsView.jsx
│   │   │   │   └── SwapRequestCard.jsx
│   │   │   └── Layout/
│   │   │       ├── Navbar.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx       # Authentication context
│   │   ├── services/
│   │   │   └── api.js                # Axios configuration
│   │   ├── App.jsx                   # Main app component
│   │   ├── index.js                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── .env                          # Environment variables
│   ├── .gitignore
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── .gitignore
└── README.md
```

---

## 📸 Screenshots

### Login Page
Beautiful glassmorphism design with gradient animations
![Login Page]

### Calendar View
Manage your events and make them swappable
![Calendar View]

### Marketplace
Browse available slots from other users
![Marketplace]

### Swap Requests
Accept or reject incoming swap requests
![Swap Requests]

---

## 🚢 Deployment

### Backend Deployment (Heroku Example)

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create new app
heroku create slotswapper-api

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key

# Deploy
git subtree push --prefix backend heroku main

# View logs
heroku logs --tail
```

### Frontend Deployment (Vercel Example)

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Set environment variables in Vercel dashboard
# REACT_APP_API_URL=https://your-api.herokuapp.com/api
```

### Alternative: Docker Deployment

```dockerfile
# Dockerfile for backend
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

```bash
# Build and run
docker build -t slotswapper-backend .
docker run -p 5000:5000 slotswapper-backend
```

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] User can sign up with valid credentials
- [ ] User can log in with correct credentials
- [ ] User cannot access protected routes without authentication
- [ ] User can create a new event
- [ ] User can mark event as swappable
- [ ] Swappable events appear in marketplace
- [ ] User can request a swap
- [ ] Target user receives swap request
- [ ] Target user can accept swap
- [ ] Ownership transfers correctly on accept
- [ ] Target user can reject swap
- [ ] Slots return to swappable on reject
- [ ] User cannot swap with pending slots
- [ ] UI updates in real-time after operations

### Running Tests

```bash
# Backend tests (if implemented)
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

### 1. Fork the Repository

Click the "Fork" button at the top right of this page.

### 2. Clone Your Fork

```bash
git clone https://github.com/your-username/slotswapper.git
cd slotswapper
```

### 3. Create a Branch

```bash
git checkout -b feature/amazing-feature
```

### 4. Make Your Changes

- Write clean, commented code
- Follow existing code style
- Test your changes thoroughly

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add amazing feature"
```

### 6. Push to Your Fork

```bash
git push origin feature/amazing-feature
```

### 7. Open a Pull Request

Go to the original repository and click "New Pull Request"

### Code Style Guidelines

- Use meaningful variable names
- Add comments for complex logic
- Follow ESLint rules
- Keep functions small and focused
- Write descriptive commit messages

---

## 🐛 Known Issues

- [ ] Concurrent swap requests on same slot need additional handling
- [ ] Time zone handling could be improved
- [ ] Need pagination for large event lists
- [ ] Mobile navigation needs enhancement

---

## 🗺️ Roadmap

### Version 2.0
- [ ] Real-time notifications with WebSockets
- [ ] Email notifications for swap requests
- [ ] Calendar integration (Google Calendar, Outlook)
- [ ] Advanced filtering and search
- [ ] User profiles and ratings
- [ ] Recurring events support

### Version 3.0
- [ ] Mobile app (React Native)
- [ ] Team/organization features
- [ ] Analytics dashboard
- [ ] AI-powered smart matching
- [ ] Multi-language support

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 SlotSwapper

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Authors

- **Your Name** - *Initial work* - [YourGithub](https://github.com/yourusername)

See also the list of [contributors](https://github.com/yourusername/slotswapper/contributors) who participated in this project.

---

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- Icons by [Lucide Icons](https://lucide.dev/)
- UI components inspired by [Tailwind UI](https://tailwindui.com/)
- Community feedback and suggestions

---

## 📞 Contact

**Project Link:** [https://github.com/yourusername/slotswapper](https://github.com/yourusername/slotswapper)

**Your Name**
- Email: nikhil000021@gmail.com
- LinkedIn: https://www.linkedin.com/in/nikhil-singh-rajpoot-436697274/
- Twitter: https://x.com/Nikhil_1X

---

## 💖 Support

If you like this project, please give it a ⭐️ on GitHub!

You can also:
- Share it with your friends
- Report bugs and request features
- Contribute to the codebase
- Sponsor the project

---

<div align="center">

**Made with ❤️ by developers, for developers**

[⬆ Back to Top](#-slotswapper)

</div>