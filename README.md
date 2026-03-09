# Mentora Backend API

This repository contains the simplified backend for the Mentora platform, enabling interactions between Parents, Students, and Mentors, along with an AI Summarization integration.

## Technologies Used
- **Node.js**: Runtime environment.
- **Express.js**: Web server framework.
- **TypeScript**: Strict type-checking.
- **PostgreSQL**: Relational database.
- **Sequelize**: Object-Relational Mapping (ORM).
- **Zod**: Request validation.
- **JWT & bcrypt**: Authentication & security.
- **Gemini AI**: LLM Text Summarization.

## Prerequisites
- Node.js (v18+)
- PostgreSQL installed and running locally.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory and configure it mapping to your PostgreSQL setup and Gemini AI account:
   ```env
   PORT=3000
   DB_NAME=mentora
   DB_USER=postgres
   DB_PASSWORD=root
   DB_HOST=localhost
   DB_PORT=5432
   JWT_SECRET=supersecret123
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Running the Server**
   To start the backend in development mode with hot-reloading:
   ```bash
   npm run dev
   ```
   (Alternatively, build using `npx tsc` and run `node dist/index.js`).

   Upon starting, Sequelize will automatically synchronize the models with your database (without dropping existing tables).

## API Documentation

All endpoints (except public ones) expect a valid JWT token in the `Authorization` header:
`Authorization: Bearer <your_token>`

### Auth (Public)
* `POST /auth/signup`
  * Body: `{ "email": "user@example.com", "password": "password123", "role": "PARENT" }` (Role: `PARENT` or `MENTOR`)
* `POST /auth/login`
  * Body: `{ "email": "user@example.com", "password": "password123" }`

### Profile (Protected)
* `GET /me` (Any authenticated user)

### Students (Protected - PARENT Only)
* `POST /students`
  * Body: `{ "name": "John Doe" }`
* `GET /students`

### Lessons (Protected - MENTOR Only)
* `POST /lessons`
  * Body: `{ "title": "Math 101", "description": "Algebra basics" }`

### Bookings (Protected - PARENT Only)
* `POST /bookings`
  * Body: `{ "studentId": 1, "lessonId": 1 }`

### Sessions (Protected)
* `POST /sessions` (MENTOR Only)
  * Body: `{ "lessonId": 1, "date": "2026-03-08T10:00:00Z", "topic": "Fractions", "summary": "Covered basics" }`
* `GET /lessons/:id/sessions` (Any authenticated user)
* `POST /sessions/:id/join` (PARENT Only - Bonus Feature)
  * Body: `{ "studentId": 1 }`

### LLM Summarization (Public - Rate Limited to 5 requests / min)
* `POST /llm/summarize`
  * Body: `{ "text": "A long text to summarize..." }` (Min: 50 chars, Max: 10,000 chars).
  * Returns: `{ "summary": "...", "model": "gemini-2.5-flash" }`
  * Errors: Returns 400 for bad input, 413 for payload too large, and 502 for upstream LLM provider failures.

#### Testing the LLM Endpoint
```bash
curl -X POST http://localhost:3000/llm/summarize \
  -H "Content-Type: application/json" \
  -d '{"text": "A mentor is a person who gives a younger or less experienced person help and advice over a period of time, especially at work or school. Effective mentoring involves providing guidance, support, and constructive feedback to help the mentee develop their skills and reach their full potential. Mentors often share their own experiences and insights to help mentees navigate challenges and make informed decisions about their education and career paths."}'
```
