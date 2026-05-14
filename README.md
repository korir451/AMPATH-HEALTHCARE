# AMPATH Healthcare System

A modern healthcare website and backend using HTML, CSS, JavaScript, Node.js, Express, and MySQL.

## Setup

1. Install MySQL and create a database:
   ```sql
   CREATE DATABASE ampath_healthcare;
   ```

2. Run the schema script:
   ```bash
   mysql -u root -p ampath_healthcare < database/schema.sql
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file from the example:
   ```bash
   copy .env.example .env
   ```

5. Update `.env` with your MySQL connection details.

6. Seed the database (optional):
   ```bash
   node database/seed.js
   ```

7. Start the development server:
   ```bash
   npm run dev
   ```

8. Open the site in your browser:
   - `http://localhost:5000`

## Project structure

- `index.html` — main frontend landing page
- `style.css` — responsive design and layout
- `script.js` — frontend form handling and API calls
- `backend/server.js` — Express server and API routing
- `backend/config/db.js` — MySQL connection helper
- `backend/models` — database models for users, appointments, messages, doctors, and blog posts
- `backend/controllers` — API controller logic
- `backend/routes` — route definitions
- `backend/middleware` — error handling and auth support
- `database/schema.sql` — MySQL database schema
- `database/seed.js` — sample data seeder

## API Endpoints

- `POST /api/appointments` — create appointment requests
- `GET /api/appointments` — list appointments
- `POST /api/contact` — send contact message
- `GET /api/contact` — list contact messages
- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login a user
- `GET /api/doctors` — list doctors
- `POST /api/doctors` — add doctor data
- `GET /api/blog` — list blog posts
- `POST /api/blog` — add blog content

## Notes

This version includes a full Node.js backend and responsive frontend with MySQL database support. For production use, deploy to a service such as Render or Railway and connect to a MySQL database.
