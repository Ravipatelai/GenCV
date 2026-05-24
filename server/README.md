# GenCV Backend Server 🚀

Welcome to the **GenCV Backend Server**! This repository houses the powerful, production-ready Express.js API that drives the GenCV resume and cover letter builder. It is integrated with state-of-the-art LLMs via **Groq** to automatically generate tailored, high-quality, and professional career documents.

---

## ✨ Features

- **AI-Powered Generation**: Instantly build highly professional resumes and cover letters leveraging the high-speed **Groq SDK** and **Llama 3.3 (70B Versatile)** model.
- **Secure Authentication**: User sign-up, sign-in, and session management powered by JWT cookies and MongoDB.
- **Robust Security & Rate Limiting**: Automatic protection via API rate limiters (`express-rate-limit`) to prevent abuse (configured for 100 requests per 24 hours per IP).
- **Firebase Admin Integration**: Support for cloud-based backend services.
- **Clean Architecture**: Structured with clear separation of concerns across controllers, routes, models, config, and middlewares.

---

## 🛠️ Tech Stack

* **Runtime & Framework**: Node.js & Express.js
* **AI Provider**: Groq SDK (`llama-3.3-70b-versatile` model)
* **Database**: MongoDB (via Mongoose ODM)
* **Authentication**: JSON Web Tokens (JWT) & bcryptjs
* **Cloud Services**: Firebase Admin SDK

---

## 📁 Project Structure

```bash
server/
├── config/             # Database connection & configurations
│   └── db.js
├── controllers/        # Core business & request-handling logic
│   ├── authController.js
│   └── geminiController.js  # (Handles Groq AI resume/cover-letter logic)
├── middlewares/        # Express middleware (rate limiting, auth, etc.)
│   └── rateLimiter.js
├── models/             # Mongoose schemas for MongoDB
├── routes/             # REST API endpoint definitions
│   ├── authRoute.js
│   └── geminiRoutes.js
├── utils/              # Utility helpers (Groq API client config, Firebase)
│   ├── firebaseAdmin.js
│   └── groq.js
├── .env                # Private environment variables (ignored by Git)
├── index.js            # Express app entrypoint & server setup
└── package.json        # Node dependency manifest
```

---

## 🚀 Setup & Installation

### 1. Prerequisites
Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v16+ recommended)
* [MongoDB](https://www.mongodb.com/) (running locally or a remote MongoDB Atlas URI)

### 2. Install Dependencies
Navigate to the server directory and run:
```bash
npm install
```

### 3. Environment Variables Setup
Create a `.env` file in the root of the `/server` directory and add the following keys:
```env
PORT=5000
GROQ_API_KEY=your_groq_api_key_here
MONGO_URI=mongodb://localhost:27017/genCV
JWT_SECRET=your_jwt_secret_token_here
```

### 4. Running the Server

* **For Development (with Auto-Reload)**:
  ```bash
  npm run server
  ```
  *(Uses `node --watch` to automatically restart on file changes)*

* **For Production**:
  ```bash
  npm start
  ```

Your server will be up and running on `http://localhost:5000`.

---

## 📡 API Endpoints

### AI Services (`/api`)

#### 📄 Generate Resume
* **Endpoint**: `POST /api/generate-resume`
* **Rate Limit**: Max 100 requests per 24 hours per IP.
* **Payload Format**:
  ```json
  {
    "name": "Jane Doe",
    "skills": ["JavaScript", "React", "Node.js", "CSS"],
    "experience": "3 years as a Frontend Engineer at TechCorp."
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "resume": "...[AI-Generated Plain Text Resume]..."
  }
  ```

#### ✉️ Generate Cover Letter
* **Endpoint**: `POST /api/generate-coverletter`
* **Rate Limit**: Max 100 requests per 24 hours per IP.
* **Payload Format**:
  ```json
  {
    "name": "Ravikant kumar",
    "position": "Senior Frontend Developer",
    "company": "InnovativeSolutions Inc.",
    "skills": "React, TypeScript, CSS"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "letter": "...[AI-Generated Cover Letter Plain Text]..."
  }
  ```

---

## 🔒 Security & Optimization

* **Rate Limiting**: Integrated `express-rate-limit` to safeguard the Groq API from spam, configured to block after `100` requests daily per IP.
* **CORS Protection**: Allowed origin set to `http://localhost:5173` (with credentials enabled) for secure client-server communication.
* **Secure Cookies**: Utilizing JWT stored inside HTTP-only cookies for robust user session management.
