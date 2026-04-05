# 🗳️ Voting App — Node.js REST API

A secure, role-based voting application backend built with **Node.js**, **Express**, and **MongoDB**. It provides RESTful APIs for user authentication, candidate management, and real-time vote counting.

---

## 📌 Features

- **User Registration & Login** — Secure sign-up and sign-in with hashed passwords
- **JWT Authentication** — Stateless, token-based session management
- **Role-Based Access Control (RBAC)** — Separate permissions for admins and voters
- **Candidate Management** — Full CRUD operations for managing candidates
- **Real-Time Vote Counting** — Track and retrieve live vote tallies
- **Password Hashing** — Bcrypt-powered password protection

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Runtime      | Node.js                             |
| Framework    | Express.js                          |
| Database     | MongoDB (via Mongoose)              |
| Auth         | JWT (`jsonwebtoken`), Passport.js   |
| Security     | Bcrypt, dotenv                      |
| Dev Tools    | Nodemon                             |

---

## 📁 Project Structure

```
voting_app_node/
├── dummy data/        # Sample seed data for testing
├── models/            # Mongoose schemas (User, Candidate, etc.)
├── routes/            # Express route handlers
├── middleware/jwt.js  # JWT utility functions
├── server.js          # App entry point
├── planning.txt       # Project planning notes
├── package.json
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/maddeshia/voting_app_node.git
cd voting_app_node

# 2. Install dependencies
npm install

# 3. Create a .env file
touch .env
```

### Environment Variables

Add the following to your `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
node server.js
```

---

## 🔐 API Endpoints

### Auth Routes

| Method | Endpoint            | Description              | Access  |
|--------|---------------------|--------------------------|---------|
| POST   | `/auth/register`    | Register a new user      | Public  |
| POST   | `/auth/login`       | Login and receive JWT    | Public  |

### Candidate Routes

| Method | Endpoint               | Description                  | Access  |
|--------|------------------------|------------------------------|---------|
| GET    | `/candidate`           | Get all candidates           | Public  |
| POST   | `/candidate`           | Add a new candidate          | Admin   |
| PUT    | `/candidate/:id`       | Update candidate info        | Admin   |
| DELETE | `/candidate/:id`       | Remove a candidate           | Admin   |

### Vote Routes

| Method | Endpoint               | Description                  | Access  |
|--------|------------------------|------------------------------|---------|
| POST   | `/candidate/vote/:id`  | Cast a vote for a candidate  | Voter   |
| GET    | `/candidate/vote/count`| Get live vote counts         | Public  |

> **Note:** Protected routes require a Bearer token in the `Authorization` header.

---

## 🧪 Testing with Dummy Data

Sample data is provided in the `dummy data/` folder. You can seed the database using your preferred MongoDB import tool or write a seed script.

---

## 👤 Author

**Satyam Maddeshia**  
GitHub: [@maddeshia](https://github.com/maddeshia)

---

## 📄 License

This project is licensed under the **ISC License**.