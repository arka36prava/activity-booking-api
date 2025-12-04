# 🏆 Activity Booking API (Next.js App Router + Prisma + JWT)

This project is a **backend API for activity booking**, built using:

- **Next.js 14 – App Router (`route.js`)**
- **Prisma ORM (SQLite)**
- **JWT-based authentication**
- **Bcrypt password hashing**

Users can:

- Register an account  
- Log in and receive a JWT token  
- View activities  
- Create activities (authenticated)  
- Book activities (authenticated)  
- View their own bookings  

---

# 📚 Table of Contents

1. [Tech Stack](#-tech-stack)  
2. [Features](#-features)  
3. [Project Structure](#-project-structure)  
4. [Setup Instructions](#-setup-instructions)  
5. [Environment Variables](#️-environment-variables)  
6. [Prisma Setup](#-prisma-setup)  
7. [API Documentation](#-api-documentation)  
8. [cURL Examples](#-curl-examples)  
9. [Validations](#-validations)  
10. [Author](#-author)

---

# 🚀 Tech Stack

- **Next.js 14** (App Router)
- **Prisma ORM**
- **SQLite Database**
- **JWT Authentication**
- **Bcrypt Password Hashing**

---

# ✨ Features

✔ User Registration  
✔ User Login (JWT Token)  
✔ Create Activity (Auth Required)  
✔ View All Activities  
✔ View Activity by ID  
✔ Book Activity  
✔ Prevent double booking  
✔ Prevent booking after capacity full  
✔ View User Bookings  

---

# 🗂 Project Structure


---> project structure
activity-booking-api/
│
├── app/
│ └── api/
│ ├── auth/
│ │ ├── register/route.js
│ │ └── login/route.js
│ ├── activities/
│ │ ├── route.js
│ │ └── [id]/route.js
│ └── bookings/
│ ├── route.js
│ └── me/route.js
│
├── lib/
│ ├── prisma.js
│ └── auth.js
│
├── middleware/
│ └── auth.js
│
├── prisma/
│ ├── schema.prisma
│ └── migrations/
│
├── .env
├── package.json
└── README.md


----> prisma set-up

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String
  isAdmin   Boolean  @default(false)
  bookings  Booking[]
}

model Activity {
  id          Int      @id @default(autoincrement())
  title       String
  description String?
  date        DateTime?
  capacity    Int
  bookings    Booking[]
}

model Booking {
  id         Int      @id @default(autoincrement())
  userId     Int
  activityId Int
  createdAt  DateTime @default(now())

  user       User     @relation(fields: [userId], references: [id])
  activity   Activity @relation(fields: [activityId], references: [id])

  @@unique([userId, activityId])
}

 --->> API Documentation
Authentication APIs
🔹 POST /api/auth/register

{
  "name": "Arkaprava",
  "email": "ark@example.com",
  "password": "123456"
}

POST /api/auth/login

{
  "email": "ark@example.com",
  "password": "123456"
}


POST /api/activities
{
  "title": "Yoga Class",
  "description": "Morning session",
  "date": "2025-12-10T07:00:00.000Z",
  "capacity": 10
}

