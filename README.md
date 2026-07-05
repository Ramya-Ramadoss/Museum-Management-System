<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=250&color=0:00C9FF,50:92FE9D,100:00C9FF&text=MUSEUM%20MANAGEMENT&fontSize=55&fontColor=ffffff&animation=fadeIn&fontAlignY=40"/>
</p>

#  🏛️ Museum Management System
### A Full-Stack Museum Administration & Artifact Management Platform

A modern web-based Museum Management System built using **Node.js, Express.js, MySQL, HTML, CSS, and JavaScript** that digitizes museum operations by managing artifacts, exhibitions, employees, visitors, donations, departments, and museums through a centralized platform.A complete Full-Stack Museum Management System built for organizing and streamlining museum operations including artifacts, exhibits, employees, and visitors. 

It is entirely modular, separated by an Express backend dynamically binding REST API endpoints connecting to an optimized MySQL database, and a vanilla JavaScript interactive dashboard fetching and plotting data locally!


![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

# 📖 Table of Contents

- Overview
- Problem Statement
- Solution
- Key Features
- System Architecture
- Technology Stack
- Database Design
- Modules
- Project Structure
- Installation
- API Overview
- Testing
- Future Enhancements
- Screenshots
- Contributors
- License

---

## 🚀 How to Start the App for Demo

There are two isolated components you need to run for the full-stack system: The Backend API Server and the Frontend Web Application.

### 1. Database Automated Seeding
If you are presenting an empty system to an instructor or need placeholders, you can inject real dummy-data directly into MySQL:
1. Open terminal in the `backend` folder.
2. Run: 
   ```bash
   node seed.js
   ```
   *This automatically creates ~3 records per module (Visitors, Artifacts, Curators, etc.) so your tables instantly have data!*

### 2. Start Backend Server
1. Navigate to the `backend` directory in your terminal.
2. Run:
   ```bash
   node server.js
   ```
   *Your server will start gracefully on `http://localhost:5000` connected to MySQL.*

### 3. Start Frontend Dashboard
1. Open a **new** terminal in your project root or `frontend` directory.
2. Run your lightweight development server. The easiest approach is using `npx serve`:
   ```bash
   npx serve frontend -p 3000
   ```
3. Open a Web Browser and go to `http://localhost:3000`. You will be instantly authenticated into your administrative dashboard!

---
# 🏛️ Overview

Museums preserve invaluable cultural and historical heritage. Managing thousands of artifacts, exhibitions, employees, donations, and visitor records manually is both time-consuming and error-prone.

The **Museum Management System** provides a centralized digital platform that replaces traditional paperwork and spreadsheets with an intuitive web application.

The platform enables administrators to:

- Manage museums and departments
- Register and monitor artifacts
- Schedule exhibitions
- Maintain employee information
- Track visitor records
- Record donations
- Perform CRUD operations securely
- Maintain relational data integrity

The system follows a scalable client-server architecture and uses RESTful APIs for communication between the frontend and backend.

---

# 🚨 Problem Statement

Traditional museum management suffers from several operational challenges:

- Paper-based documentation
- Duplicate records
- Manual artifact tracking
- Difficult report generation
- Slow data retrieval
- High maintenance effort
- Limited accessibility
- Poor analytical capabilities

As museums continue to expand, these issues significantly impact operational efficiency.

---

# 💡 Proposed Solution

The Museum Management System introduces a centralized web application that automates museum administration.

The platform provides:

- Secure database-driven management
- Real-time CRUD operations
- Normalized relational database
- REST API architecture
- Interactive user interface
- Modular backend
- Dynamic resource routing
- Easy scalability

---

# ✨ Key Features

## Museum Management

- Add museums
- Update museum details
- Delete museums
- View museum information

---

## Department Management

- Department creation
- Floor assignment
- Museum mapping
- Department hierarchy

---

## Employee Management

- Employee registration
- Contact information
- Designation tracking
- Salary records

---

## Curator Management

- Curator specialization
- Experience management
- Artifact assignments

---

## Artifact Registry

Manage:

- Artifact details
- Category
- Historical information
- Museum assignment
- Department mapping
- Curator mapping

---

## Exhibition Management

- Create exhibitions
- Manage exhibition themes
- Display artifacts
- Schedule exhibitions

---

## Visitor Management

- Visitor registration
- Membership records
- Visit history
- Ratings

---

## Donation Management

- Donor records
- Donation amount
- Date tracking
- Financial records

---

## Dynamic CRUD Operations

Supports complete:

- Create
- Read
- Update
- Delete

operations across all entities.

---

# 🏗️ System Architecture

```
                User
                  │
                  ▼
        HTML + CSS + JavaScript
                  │
                  ▼
          REST API Requests
                  │
                  ▼
         Node.js + Express Server
                  │
                  ▼
        Dynamic Generic Router
                  │
                  ▼
         MySQL Relational Database
```

### Three-Tier Architecture

### Presentation Layer

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API

Responsible for:

- Forms
- Dashboard
- Tables
- User interaction

---

### Business Logic Layer

Built with:

- Node.js
- Express.js

Responsibilities:

- CRUD operations
- Request validation
- Routing
- Database interaction
- Error handling

---

### Data Layer

Powered by MySQL.

Includes normalized tables with:

- Primary Keys
- Foreign Keys
- Constraints
- Relationships

---

# 🛠️ Technology Stack

## Frontend

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API

## Backend

- Node.js
- Express.js

## Database

- MySQL
- MySQL2

## Development Tools

- VS Code
- Postman
- Git
- GitHub

---

# 🗄️ Database Design

The project contains multiple interconnected relational tables.

### Main Entities

- Museum
- Department
- Employee
- Employee Contact
- Curator
- Artifact
- Exhibition
- Artifact_Exhibition
- Visitor
- Visit Record
- Donation

Relationships ensure data consistency using foreign key constraints.

---

# 📦 Working Modules

## 1. Museum Module

Stores museum information.

Fields include:

- Museum ID
- Museum Name
- City
- Country

---

## 2. Department Module

Maintains departments inside museums.

Includes:

- Department ID
- Floor Number
- Department Name

---

## 3. Employee Module

Stores:

- Employee details
- Designation
- Email
- Salary

---

## 4. Curator Module

Maintains:

- Experience
- Specialization
- Assigned artifacts

---

## 5. Artifact Module

Stores:

- Artifact Name
- Category
- Museum
- Department
- Curator

---

## 6. Exhibition Module

Maintains:

- Exhibition details
- Themes
- Duration

---

## 7. Visitor Module

Records:

- Visitors
- Membership
- Visits
- Ratings

---

## 8. Donation Module

Stores:

- Donor information
- Donation amount
- Date

---

# 📂 Project Structure

```
Museum-Management-System/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── assets/
│   └── index.html
│
├── backend/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   └── server.js
│
├── screenshots/
│
├── README.md
│
└── package.json
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/Museum-Management-System.git
```

## Navigate

```bash
cd Museum-Management-System
```

## Install Dependencies

```bash
npm install
```

## Configure Database

Create MySQL database.

Import schema.

Update database credentials.

---

## Start Backend

```bash
npm start
```

---

## Open Frontend

Launch

```
index.html
```

or use Live Server.

---

# 🌐 API Overview

Example endpoints:

```
GET     /api/museums
POST    /api/museums

GET     /api/artifacts
POST    /api/artifacts

GET     /api/employees
POST    /api/employees

GET     /api/exhibitions
POST    /api/exhibitions

GET     /api/visitors
POST    /api/visitors
```

---

# 🧪 Testing

The application has been tested using:

- CRUD testing
- API testing
- Integration testing
- Validation testing
- Database testing

Testing verifies:

- Data consistency
- Foreign key integrity
- Error handling
- API responses
- Secure database operations

---

# 📈 Future Enhancements

- JWT Authentication
- Role-Based Access Control
- Dashboard Analytics
- Data Visualization
- QR Code Ticketing
- Online Booking
- Cloud Deployment
- AWS RDS Integration
- Docker Support
- Payment Gateway Integration
- Email Notifications
- Report Generation
- Inventory Analytics
- AI-powered Visitor Insights

---

# 📸 Screenshots

> Add screenshots here

- Dashboard
- Museum Management
- Artifact Management
- Employee Module
- Visitor Module
- Database Schema
- API Testing (Postman)

---

# 🚀 Learning Outcomes

This project demonstrates practical implementation of:

- Full Stack Web Development
- REST API Design
- Relational Database Design
- CRUD Operations
- MySQL Relationships
- Backend Architecture
- Dynamic Routing
- Client-Server Communication
- Database Normalization
- MVC Concepts

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# 📜 License

This project is developed for educational and academic purposes.

---

<div align="center">

### ⭐ If you found this project useful, consider giving it a Star!

Made with ❤️ using Node.js, Express.js, MySQL & JavaScript

</div>
