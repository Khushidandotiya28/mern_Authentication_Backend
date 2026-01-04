# MERN Authentication Backend

Backend-only authentication system built to **implement and strengthen core authentication and security concepts** in MERN.

## Features
- User signup & login
- JWT-based authentication
- Password hashing using **bcrypt.js**
- Email verification using OTP
- Password reset with OTP
- Protected routes (`isAuthenticated`)
- Email services using **Nodemailer (App Password)**

## Authentication Flow
- Send verification OTP on signup
- Verify user email
- Send reset password OTP
- Reset password securely
- JWT-based session handling

## Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT
- bcrypt.js
- Nodemailer

> Note: This is a backend-only project created to practice and revise authentication concepts in isolation.
