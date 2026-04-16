const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
    // Connect without DB first to create it
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'student123'
    });

    try {
        console.log("Creating database museum if not exists...");
        await connection.query("CREATE DATABASE IF NOT EXISTS museum");
        await connection.query("USE museum");

        console.log("Disabling foreign key checks...");
        await connection.query("SET FOREIGN_KEY_CHECKS = 0");

        const tables = [
            `CREATE TABLE IF NOT EXISTS Museum (
                Museum_ID INT PRIMARY KEY,
                Museum_Name VARCHAR(255) NOT NULL,
                Street VARCHAR(255),
                City VARCHAR(100),
                State VARCHAR(100),
                Country VARCHAR(100),
                Pincode INT,
                Email VARCHAR(255),
                Established_Year INT,
                Opening_Hours VARCHAR(100),
                Entry_Fee INT
            )`,
            `CREATE TABLE IF NOT EXISTS Employee (
                Emp_ID INT PRIMARY KEY,
                First_Name VARCHAR(100) NOT NULL,
                Middle_Name VARCHAR(100),
                Last_Name VARCHAR(100) NOT NULL,
                Designation VARCHAR(100),
                Gender ENUM('Male','Female','Other'),
                Email VARCHAR(255),
                Salary INT,
                Date_of_Joining DATE,
                Department_ID INT
            )`,
            `CREATE TABLE IF NOT EXISTS Department (
                Department_ID INT PRIMARY KEY,
                Department_Name VARCHAR(255) NOT NULL,
                Floor_No INT,
                Museum_ID INT,
                Head_ID INT,
                FOREIGN KEY (Museum_ID) REFERENCES Museum(Museum_ID) ON DELETE SET NULL,
                FOREIGN KEY (Head_ID) REFERENCES Employee(Emp_ID) ON DELETE SET NULL
            )`,
            `CREATE TABLE IF NOT EXISTS Employee_Contact (
                Emp_ID INT,
                Contact_No VARCHAR(20),
                PRIMARY KEY (Emp_ID, Contact_No),
                FOREIGN KEY (Emp_ID) REFERENCES Employee(Emp_ID) ON DELETE CASCADE
            )`,
            `CREATE TABLE IF NOT EXISTS Curator (
                Curator_ID INT PRIMARY KEY,
                Emp_ID INT,
                Experience_Years INT,
                Qualification VARCHAR(255),
                Specialization VARCHAR(255),
                Museum_ID INT,
                FOREIGN KEY (Emp_ID) REFERENCES Employee(Emp_ID) ON DELETE CASCADE,
                FOREIGN KEY (Museum_ID) REFERENCES Museum(Museum_ID) ON DELETE SET NULL
            )`,
            `CREATE TABLE IF NOT EXISTS Artifact (
                Artifact_ID INT PRIMARY KEY,
                Artifact_Name VARCHAR(255),
                Category ENUM('Painting','Sculpture','Weapon','Textile'),
                Country VARCHAR(100),
                Civilization VARCHAR(100),
                Century VARCHAR(100),
                Height INT,
                Width INT,
                Weight INT,
                Museum_ID INT,
                Department_ID INT,
                Curator_ID INT,
                FOREIGN KEY (Museum_ID) REFERENCES Museum(Museum_ID) ON DELETE SET NULL,
                FOREIGN KEY (Department_ID) REFERENCES Department(Department_ID) ON DELETE SET NULL,
                FOREIGN KEY (Curator_ID) REFERENCES Curator(Curator_ID) ON DELETE SET NULL
            )`,
            `CREATE TABLE IF NOT EXISTS Exhibition (
                Exhibition_ID INT PRIMARY KEY,
                Exhibition_Name VARCHAR(255),
                Theme VARCHAR(255),
                Start_Date DATE,
                End_Date DATE,
                Venue VARCHAR(255),
                Entry_Fee INT,
                Organizer_ID INT,
                FOREIGN KEY (Organizer_ID) REFERENCES Employee(Emp_ID) ON DELETE SET NULL
            )`,
            `CREATE TABLE IF NOT EXISTS Artifact_Exhibition (
                Artifact_ID INT,
                Exhibition_ID INT,
                Display_Position VARCHAR(255),
                Security_Level ENUM('Low','Medium','High'),
                PRIMARY KEY (Artifact_ID, Exhibition_ID),
                FOREIGN KEY (Artifact_ID) REFERENCES Artifact(Artifact_ID) ON DELETE CASCADE,
                FOREIGN KEY (Exhibition_ID) REFERENCES Exhibition(Exhibition_ID) ON DELETE CASCADE
            )`,
            `CREATE TABLE IF NOT EXISTS Visitor (
                Visitor_ID INT PRIMARY KEY,
                Name VARCHAR(255),
                Gender VARCHAR(50),
                DOB DATE,
                Country VARCHAR(100),
                Membership_Type ENUM('Basic','Premium'),
                Email VARCHAR(255)
            )`,
            `CREATE TABLE IF NOT EXISTS Visit_Record (
                Visit_ID INT PRIMARY KEY,
                Visitor_ID INT,
                Museum_ID INT,
                Exhibition_ID INT,
                Date_of_Visit DATE,
                Rating INT CHECK (Rating >= 1 AND Rating <= 5),
                Feedback TEXT,
                FOREIGN KEY (Visitor_ID) REFERENCES Visitor(Visitor_ID) ON DELETE CASCADE,
                FOREIGN KEY (Museum_ID) REFERENCES Museum(Museum_ID) ON DELETE SET NULL,
                FOREIGN KEY (Exhibition_ID) REFERENCES Exhibition(Exhibition_ID) ON DELETE SET NULL
            )`,
            `CREATE TABLE IF NOT EXISTS Donation_Record (
                Donation_No INT PRIMARY KEY,
                Museum_ID INT,
                Donor_Name VARCHAR(255),
                Amount INT,
                Donation_Date DATE,
                Purpose VARCHAR(255),
                FOREIGN KEY (Museum_ID) REFERENCES Museum(Museum_ID) ON DELETE SET NULL
            )`
        ];

        for (const query of tables) {
            await connection.query(query);
            console.log("Executed query successfully.");
        }

        // Fix the Employee -> Department circular logic
        await connection.query(`ALTER TABLE Employee ADD CONSTRAINT fk_emp_dept FOREIGN KEY (Department_ID) REFERENCES Department(Department_ID) ON DELETE SET NULL`);

        console.log("Enabling foreign key checks...");
        await connection.query("SET FOREIGN_KEY_CHECKS = 1");

        console.log("Database initialized successfully!");
        process.exit(0);
    } catch (e) {
        if(e.code === 'ER_DUP_KEYNAME') {
            // Constraint probably exists already
            console.log("Tables may already exist or constraints are already there.");
            process.exit(0); 
        }
        console.error("Database initialization failed:", e);
        process.exit(1);
    }
}

initDB();
