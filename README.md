# Finance Dashboard Backend

## About the Project

This project is a backend system for managing financial records with role-based access control. 

The idea is to simulate a simple finance dashboard where different types of users can interact with the data based on their permissions.

I focused on keeping the structure clean and the logic simple but meaningful.

---

## What I Built

### User Management
- Create users
- Assign roles (admin, analyst, viewer)
- Update user details

### Financial Records
- Add income and expense entries
- View all records
- Update and delete records
- Filter records by type and category

### Dashboard
- Total income
- Total expenses
- Balance calculation

### Access Control
- Admin → full access
- Analyst → can view records and dashboard
- Viewer → read-only access

Role is handled using request headers for simplicity.



## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose



## How to Run the Project



1. Install dependencies

npm install


2. Create a `.env` file in the root directory:

MONGO_URI= mongodb://127.0.0.1:27017/BackendDB
PORT=5000


3. Run the server

node src/app.js


## API Testing

I tested the APIs using Postman.

For protected routes, I used headers like:

role: admin