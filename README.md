# Full-Stack To-Do Application

A clean, functional, full-stack To-Do list application built from scratch using Node.js, Express, MongoDB, and React (Vite).

## Features
- **Task Management:** Create tasks with mandatory titles, optional descriptions, categories, and due dates.
- **View Tasks:** All tasks are retrieved from the database and displayed in a clean, professional dashboard UI.
- **Mark Complete:** One-click tracking to mark tasks as completed (preventing double-completion).
- **Delete Tasks:** Remove unwanted items seamlessly.
- **Data Persistence:** Uses a MongoDB database to store tasks reliably.

## Code Structure
The application follows a standard modular mono-repo approach, keeping the frontend and backend clearly separated while being easily runnable side-by-side.

### Backend (`/backend/`)
- `server.js`: The application entry point. Connects to the database and initializes Express middleware and routes.
- `config/database.js`: Mongoose connection handler.
- `models/Task.js`: Mongoose Schema enforcing validation (e.g., the title is mandatory) and providing a structured document format.
- `routes/taskRoutes.js`: Maps CRUD endpoints (GET, POST, PUT, DELETE) directly to their respective controller functions.
- `controllers/taskController.js`: Houses the core business logic, preventing the route definitions from getting bloated.
- `middleware/errorHandler.js`: A centralized error handling wrapper so the server returns structured JSON errors instead of crashing.
- `tests/task.test.js`: Contains automated integration tests using Jest and Supertest.

### Frontend (`/frontend/`)
- `src/main.jsx` & `App.jsx`: The core React entry point managing state, API fetching (via natively supported `fetch`), and the overall layout.
- `src/components/TaskForm.jsx`: The input UI component to add new tasks.
- `src/components/TaskList.jsx`: Iterates and visually renders the existing array of tasks.
- `src/index.css`: A clean, minimalist styling file utilizing standard CSS to produce a realistic, practical, and heavily readable user layout.

## Key Design Decisions
1. **Separation of Concerns (MVC):** Logic is neatly broken down into Controllers and Models in the backend, which heavily simplifies unit testing and future scalability.
2. **React with Vite:** Chosen for blazing-fast bundling and Hot Module Replacement (HMR) during frontend development.
3. **Mongoose Strict Validation:** By validating fields directly in the Schema, we guarantee our DB doesn't get flooded with empty or improperly formatted tasks.
4. **Minimalistic Vanilla CSS:** Instead of heavily relying on third-party UI libraries like Tailwind or Bootstrap, native plain CSS was utilized to produce a focused, modern, and clean developer dashboard.

## Installation & Setup

### 1. Database Setup
Create an `.env` file inside the `backend/` directory (you can copy the provided `.env.example` file). Add your MongoDB connection string.
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster...
```

### 2. Install Dependencies
Open two separate terminal windows inside the main `todo-app` folder.

**Backend Terminal:**
```bash
# Move into the backend directory
cd backend
npm install
```

**Frontend Terminal:**
```bash
# Move into the frontend directory
cd frontend
npm install
```

### 3. Running the App
Once everything is installed, start both servers to run the application:

Start the Backend API:
```bash
# In the backend terminal
node server.js
```

Start the Frontend UI:
```bash
# In the frontend terminal
npm run dev
```

Visit the local URL shown in your React terminal (usually `http://localhost:5173`) to view and interact with the App!
