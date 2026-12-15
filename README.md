# JobTrack – Job Application Management System

## 1. Project Overview

JobTrack is a MERN stack web application designed to help users manage and track their job applications in one place.

Users can add new job applications, view application details, update application statuses, search applications, and delete records through a simple dashboard.

## 2. Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete job applications.
- Track application status:
  - Applied
  - Interview
  - Selected
  - Rejected
- Search applications by company, position, or location.
- Filter applications by status.
- Dashboard statistics to track application progress.
- MongoDB database integration.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- MongoDB Atlas

## 4. Project Structure

JobTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationControllers.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-application.png
│   └── applications-list.png
│
├── .gitignore
├── CODE0-ACTIVITIES.md
└── README.md

## 5. Application Architecture

JobTrack follows a client-server architecture.

1. React provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controller.
4. Controllers perform CRUD operations using Mongoose.
5. MongoDB stores the application records.
6. The backend returns responses to the frontend.

## 6. API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| POST | `/` | Add a new application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### Clone the repository

```bash
git clone https://github.com/SandeepReddy6815/JobTracker.git
cd JobTracker
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in your terminal, usually:

`http://localhost:5173`

## 8. Testing and Verification

The application was manually tested to verify its core functionality.

**Backend testing:**
- GET – Retrieve all applications.
- POST – Create a new application.
- PUT – Update an existing application.
- DELETE – Delete an application.
- MongoDB Atlas connection and data persistence verified.

**Frontend testing:**
- Add, view, edit and delete applications.
- Search by company, position and location.
- Filter applications by status.
- Verify dashboard statistics and application pipeline.
- Verify saved data remains available after refreshing the page.

**Build verification:**
- Frontend production build completed successfully.
- Backend startup and database connection verified.

No automated test suite is currently configured.

## 9. Code0 AI-Assisted Development

Code0 was used as an AI-assisted development and review tool during the project.

The following activities were performed:

1. Backend security and CRUD code review.
2. React frontend code review.
3. API integration and error-handling review.
4. Build and testing verification.
5. Final assessment readiness review.

Code0 was used to identify potential issues and suggest improvements. Findings were reviewed independently, and selected changes were implemented and verified.

The activity details and outcomes are documented in `CODE0-ACTIVITIES.md`.

## 10. Future Enhancements

- User authentication and login.
- Application reminders and notifications.
- Advanced analytics and charts.
- Resume management.
- Deployment to a cloud platform.

## 11. Author

Sandeep Reddy

Developed as a MERN Stack practical assessment project.

**Project Name:** JobTrack  
**Category:** Full Stack Web Development  
**Technologies:** MongoDB, Express.js, React.js, Node.js

## 12. Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application](screenshots/add-application.png)

### Applications List
![Applications List](screenshots/applications-list.png)