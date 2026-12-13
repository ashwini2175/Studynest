# StudyNest – Library & Study Space Booking System

StudyNest is a web-based Library Management and Study Space Booking System designed to simplify room reservations and help students manage their study spaces efficiently.

The platform provides separate dashboards for students and administrators, with secure authentication, room management, and booking functionality.

## 🌐 Live Demo

**Live Website:** https://studynest-sigma.vercel.app/

**GitHub Repository:** https://github.com/ashwini2175/Studynest

## ✨ Features

### 👨‍🎓 Student Dashboard
- Student registration and secure login.
- View available study rooms and spaces.
- Check room availability.
- Book study rooms.
- View personal bookings.
- Cancel bookings.

### 👨‍💼 Admin Dashboard
- Secure administrator login.
- Add and manage study rooms.
- View all student bookings.
- View registered students.
- Book rooms on behalf of registered students.
- Select a registered student when creating a booking.

### 🔐 Authentication & Security
- Role-based access control.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Environment-based configuration.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcryptjs |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Neon |

## 🏗️ Application Architecture

The application follows a frontend-backend architecture:

1. React frontend handles the user interface.
2. Express backend provides REST APIs.
3. PostgreSQL stores users, rooms, and bookings.
4. JWT authentication protects restricted operations.

## 🗄️ Database Structure

The main database tables are:

- **users:** Stores student and administrator information.
- **rooms:** Stores room names, capacity, type, and availability status.
- **bookings:** Stores user bookings, room details, dates, times, and booking status.

## 🚀 Installation and Setup

### Prerequisites
- Node.js and npm
- PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ashwini2175/Studynest.git
cd Studynest
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Configure the frontend

Create a `.env` file if using environment-based API configuration.

Example:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Install backend dependencies

Navigate to the backend application directory containing its `package.json` file and run:

```bash
npm install
```

Configure the backend environment variables using the provided `.env.example` file.

Example:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Never commit real `.env` files or secret credentials to GitHub.

### 5. Run the application

Start the backend using its configured development script.

Start the frontend:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 👤 Demo Login Credentials

**Administrator**

- Email: `admin@studynest.demo`
- Password: `Admin@12345`

**Student**

- Email: `student@studynest.demo`
- Password: `Student@12345`

These are demonstration accounts only. Change their passwords before any public or production use.

## 📌 Future Enhancements

- Email notifications for booking confirmations.
- Advanced booking filters.
- Booking history and analytics.
- Improved mobile responsiveness.
- Additional study-space categories.

## 👩‍💻 Project Purpose

StudyNest was developed as a practical web development project to demonstrate frontend development, backend API integration, database management, authentication, authorization, and deployment.

---

**Project:** StudyNest  
**Repository:** https://github.com/ashwini2175/Studynest  
**Live Application:** https://studynest-sigma.vercel.app/
