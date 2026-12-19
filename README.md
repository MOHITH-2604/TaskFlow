# TaskFlow – MERN Stack Task Management Application

TaskFlow is a web-based task management application developed using the MERN stack. It helps users organise, manage, and track their daily activities through a clean and responsive dashboard.

## Features

- Create new tasks with titles and descriptions.
- Edit existing tasks.
- Delete tasks.
- Set task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Assign due dates to tasks.
- Search tasks by title.
- Filter tasks by status.
- Dashboard displaying total, pending, in-progress, and completed task counts.
- MongoDB database integration for persistent storage.

## Application Preview

![TaskFlow Dashboard](screenshots/dashboard.png)
## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose
- REST API
- CORS
- dotenv

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Code0 AI IDE
- Git and GitHub
- npm

## Project Architecture

```text
TaskFlow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MOHITH-2604/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Database Schema

Each task contains:

- `title` – Task title (required)
- `description` – Task description
- `priority` – Low, Medium, or High
- `status` – Pending, In Progress, or Completed
- `dueDate` – Task deadline
- `createdAt` – Creation timestamp
- `updatedAt` – Last update timestamp

## Code0 AI-Assisted Development

Code0 AI IDE was used during development to support code understanding, debugging, and quality improvements.

Key development activities:

1. **Architecture Analysis:** Used Code0 to analyse the frontend, backend, database integration, project structure, and API communication flow.
2. **Backend Bug Fix:** Identified and corrected an issue where the task creation API did not save the supplied task status.
3. **UI Debugging:** Analysed CSS conflicts caused by the default Vite styles and improved dashboard styling and text visibility.
4. **Security Improvements:** Added Git ignore rules to protect environment variables and created an `.env.example` template.
5. **Code Review:** Reviewed CRUD operations, validation, error handling, database integration, and maintainability. Used the findings to identify areas for further improvement.

AI-assisted changes were reviewed during development, with application behaviour checked separately.

## Testing

The application was manually checked for:

- Creating tasks.
- Editing tasks.
- Deleting tasks.
- Searching tasks.
- Filtering tasks by status.
- Displaying dashboard statistics.
- MongoDB data persistence.

Backend JavaScript syntax was also checked using Node.js.

## Future Enhancements

- User authentication and authorization.
- Individual user task management.
- Pagination and server-side filtering.
- Improved loading and error messages.
- Automated backend and frontend testing.
- Task reminders and notifications.

## Author

**Mohith M**

GitHub: https://github.com/MOHITH-2604

## Repository

https://github.com/MOHITH-2604/TaskFlow
