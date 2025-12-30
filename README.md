# Contact Manager Application

A full-stack Contact Management application built using the **MERN stack**.  
This project allows users to create, view, search, sort, and delete contacts with persistent storage using MongoDB.

---

## 🚀 Features

- Add new contacts (Name, Email, Phone)
- View all saved contacts
- Delete contacts
- Search contacts by name
- Sort contacts alphabetically (A–Z / Z–A)
- Data persistence using MongoDB
- Basic validation and error handling

---

## 🛠️ Tech Stack

### Frontend
- React
- JavaScript (ES6)
- HTML
- Inline CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

Contact Manager/
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── config/
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ └── App.js
│ └── package.json
│
└── README.md


---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|------|---------|-------------|
| GET | /api/contacts | Fetch all contacts |
| POST | /api/contacts | Create a new contact |
| PUT | /api/contacts/:id | Update an existing contact |
| DELETE | /api/contacts/:id | Delete a contact |

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- MongoDB (Atlas or local)

---

### Backend Setup

```bash
cd backend
npm install
npm run dev

---

Create a .env file inside backend:
PORT=5000
MONGO_URI=your_mongodb_connection_string

Frontend setup:
cd frontend
npm install
npm start
Frontend runs on:
http://localhost:3000
Backend runs on:
http://localhost:5000

