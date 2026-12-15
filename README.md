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

```text
JobTrack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env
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
├── .gitignore
└── README.md
```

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
cd JobTrack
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

## 8. Testing

The backend CRUD endpoints were tested using Postman.

The frontend was tested for:
- Adding applications.
- Displaying saved applications.
- Editing application details.
- Deleting applications.

Search, filters, and dashboard statistics should also be verified before final submission.

## 9. Future Enhancements

- User authentication and login.
- Application reminders and notifications.
- Advanced analytics and charts.
- Resume management.
- Deployment to a cloud platform.

## 10. Author

Sandeep Reddy

Developed as a MERN Stack practical assessment project.

**Project Name:** JobTrack  
**Category:** Full Stack Web Development  
**Technologies:** MongoDB, Express.js, React.js, Node.js

## 11. Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application](screenshots/add-application.png)

### Applications List
![Applications List](screenshots/applications-list.png)