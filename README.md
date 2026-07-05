<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=250&color=0:00C9FF,50:92FE9D,100:00C9FF&text=MUSEUM%20MANAGEMENT&fontSize=55&fontColor=ffffff&animation=fadeIn&fontAlignY=40"/>
</p>

# MUSEUM MANAGEMENT SYSTEM

A complete Full-Stack Museum Management System built for organizing and streamlining museum operations including artifacts, exhibits, employees, and visitors. 

It is entirely modular, separated by an Express backend dynamically binding REST API endpoints connecting to an optimized MySQL database, and a vanilla JavaScript interactive dashboard fetching and plotting data locally!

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
