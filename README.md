# PulseTalk 💬

![Node.js](https://img.shields.io/badge/Node.js-v22.13.0-green) 
![React](https://img.shields.io/badge/React-v18-blue) 
![MongoDB](https://img.shields.io/badge/MongoDB-v6.0-green) 
![Socket.IO](https://img.shields.io/badge/Socket.IO-v4-orange)

**PulseTalk** is a full-stack real-time chat application built with **React.js**, **Node.js/Express**, **MongoDB**, and **Socket.IO**.  
It allows multiple users to chat instantly, shows typing indicators, and tracks online users.  

---

## Features

- ✅ User Registration & Login with JWT authentication  
- ✅ Real-time messaging with Socket.IO  
- ✅ Typing indicators to see who is typing  
- ✅ Online users count  
- ✅ Responsive and modern UI  
- ✅ Messages persist in MongoDB  

---

## Tech Stack

- **Frontend:** React.js, CSS  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (local or Atlas)  
- **Real-time:** Socket.IO  
- **Authentication:** JWT, bcrypt  

---

## Demo

> Login with multiple browsers or devices to see real-time messaging in action.

---

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/karan0897/pulseTalk.git
cd pulseTalk
```
2.**Backend setup**
```
cd backend
npm install
```
3. **Frontend setup**
 ```
   cd ../frontend
npm install
npm start
```
## Directory
pulseTalk/
├─ backend/           # Node.js + Express backend
│  ├─ models/         # Mongoose models
│  ├─ routes/         # API routes
│  ├─ middleware/     # Auth middleware
│  ├─ server.js       # Entry point
├─ frontend/          # React frontend
│  ├─ src/
│  │  ├─ pages/       # Login, Register, Chat pages
│  │  ├─ components/  # Optional reusable components
│  │  ├─ App.js
│  │  └─ index.js
└─ README.md          # Project documentation






