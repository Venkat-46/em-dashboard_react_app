## Employee Management Dashboard – React.js

# Project Overview

This project is a React.js Employee Management Dashboard that allows users to manage employee records through a clean and modern user interface.

-> The application includes:

    A Login system (mock authentication)

    A protected Dashboard

    Employee CRUD operations (Add, Edit, Delete)

    Search and combined filtering

    Employee status management (Active/Inactive)

    Profile image upload with preview

    Printable employee list

    The project follows component-based architecture, uses React Router for navigation, and communicates with a backend API to manage employee data.

    Authentication (How Login Works)

    The application uses mock authentication.

    Valid credentials are hardcoded:

    Username: admin

    Password: admin

    On successful login:

    A flag (auth=true) is stored in localStorage

    User is redirected to the Dashboard

    If credentials are invalid:

    An error alert is shown

Protected Routes:

    Dashboard access is restricted

    If auth is not found in localStorage, the user is redirected to the Login page

    This approach is sufficient for frontend assignments and demonstrates route protection logic.

# Tech Stack Used
Frontend:

    React.js (Functional Components & Hooks)

    JavaScript (ES6+)

    React Router DOM (Routing & Protected Routes)

    CSS (Plain CSS, component-scoped)

    CSS Flexbox (Layout)

    Backend / Data

    JSON Server / REST API

    API Endpoint:

    http://localhost:8000/employees

    Storage

    Local Storage (Authentication state)


# Steps to Run the Project Locally
1. Clone the Repository
git clone <your-github-repo-url>
cd employee-management-dashboard

2. Install Dependencies
npm install

3. Start JSON Server (Backend API)

Ensure you have json-server installed:

npm install -g json-server

# Run the server:

json-server --watch db.json --port 8000

# Start React App By Using Below Command

npm start


Open in browser:

http://localhost:3000

# Features Implemented

1. Login & Logout

2. Protected Dashboard

3. Employee Summary (Total / Active / Inactive)

4. Add / Edit Employee (Reusable Form)

5. Image Upload with Preview

6. Delete with Confirmation

7. Active/Inactive Toggle

8. Search by Name

9. Combined Filters (Gender + Status)

10. Print Employee List

11. Responsive UI

12. Empty & Loading States

# UI / UX Design Decisions

Component-level CSS for better maintainability

Flexbox-based layouts for responsiveness

Gradient cards and buttons for modern UI

Readable typography and spacing

Minimal dependencies (no UI libraries)

# Assumptions & Design Decisions

Authentication is mocked (no real backend auth)

Employee ID is managed by the backend (JSON Server)

Images are stored as URLs or base64 strings

State list is static (can be replaced with API later)

Printing uses browser’s native print functionality

Focus is on frontend architecture and UX


# Author

Venkatesh Boddupally
React.js | Java | Full Stack Developer