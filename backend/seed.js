const fs = require('fs');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function seedDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'student123',
        database: 'museum'
    });

    console.log("Connected to the Museum database. Starting Seed...");

    try {
        // Disable FK checks to allow bulk insert freely
        await connection.query("SET FOREIGN_KEY_CHECKS = 0");

        // We clear existing data to prevent duplicate primary keys from crashing the demo
        console.log("Clearing old records...");
        const tables = ['Donation_Record', 'Visit_Record', 'Visitor', 'Artifact_Exhibition', 'Exhibition', 'Artifact', 'Curator', 'Employee_Contact', 'Employee', 'Department', 'Museum'];
        for (const table of tables) {
            await connection.query(`TRUNCATE TABLE \`${table}\``);
        }

        console.log("Inserting demo data...");

        // 1. Museum
        await connection.query(`INSERT INTO Museum (Museum_ID, Museum_Name, City, Country) VALUES 
            (101, 'National History Museum', 'London', 'UK'),
            (102, 'The Louvre', 'Paris', 'France'),
            (103, 'Smithsonian Institution', 'Washington', 'USA'),
            (104, 'Metropolitan Museum of Art', 'New York', 'USA'),
            (105, 'British Museum', 'London', 'UK')
        `);

        // 2. Department
        await connection.query(`INSERT INTO Department (Department_ID, Department_Name, Floor_No) VALUES 
            (201, 'Ancient Antiquities', 1),
            (202, 'Renaissance Art', 2),
            (203, 'Modern Weaponry', 3),
            (204, 'Natural History', 1),
            (205, 'Space and Aviation', 4)
        `);

        // 3. Employee
        await connection.query(`INSERT INTO Employee (Emp_ID, First_Name, Last_Name, Designation, Email) VALUES 
            (301, 'Sarah', 'Jenkins', 'Floor Manager', 'sarah.j@museum.com'),
            (302, 'Michael', 'Chang', 'Tour Guide', 'm.chang@museum.com'),
            (303, 'Alex', 'Morgan', 'Security', 'alex@museum.com'),
            (304, 'Emily', 'Clark', 'Janitor', 'emily.c@museum.com'),
            (305, 'David', 'Smith', 'Ticket Agent', 'david.s@museum.com')
        `);

        // 4. Employee Contact
        await connection.query(`INSERT INTO Employee_Contact (Emp_ID, Contact_No) VALUES 
            (301, '5550198'),
            (302, '5550342'),
            (303, '5558911'),
            (304, '5554422'),
            (305, '5557766')
        `);

        // 5. Curator
        await connection.query(`INSERT INTO Curator (Curator_ID, Experience_Years, Specialization) VALUES 
            (401, 15, 'Egyptian Mythology'),
            (402, 8, 'Roman Artifacts'),
            (403, 20, '19th Century Art'),
            (404, 12, 'Dinosaur Fossils'),
            (405, 5, 'Modern Sculptures')
        `);

        // 6. Artifact
        await connection.query(`INSERT INTO Artifact (Artifact_ID, Artifact_Name, Category) VALUES 
            (501, 'Rosetta Stone', 'Sculpture'),
            (502, 'Mona Lisa', 'Painting'),
            (503, 'Medieval Broadsword', 'Weapon'),
            (504, 'Excalibur', 'Weapon'),
            (505, 'Silk Tapestry', 'Textile')
        `);

        // 7. Exhibition
        await connection.query(`INSERT INTO Exhibition (Exhibition_ID, Exhibition_Name, Theme) VALUES 
            (601, 'Dawn of Egypt', 'Ancient Civilizations'),
            (602, 'Masters of the Canvas', 'Classical Painting'),
            (603, 'Weapons of War', 'Medieval History'),
            (604, 'Jurassic Giants', 'Prehistory'),
            (605, 'Space Race', 'Modern History')
        `);

        // 8. Artifact Exhibition
        await connection.query(`INSERT INTO Artifact_Exhibition (Artifact_ID, Exhibition_ID, Display_Position) VALUES 
            (501, 601, 'Main Hall Center'),
            (502, 602, 'North Wing Gallery'),
            (503, 603, 'Armory Wall'),
            (504, 604, 'Dinosaur Hall'),
            (505, 605, 'Rocket Center')
        `);

        // 9. Visitor
        await connection.query(`INSERT INTO Visitor (Visitor_ID, Name, Membership_Type) VALUES 
            (701, 'Alice Wonderland', 'Premium'),
            (702, 'John Doe', 'Basic'),
            (703, 'Bruce Wayne', 'Premium'),
            (704, 'Clark Kent', 'Basic'),
            (705, 'Diana Prince', 'Premium')
        `);

        // 10. Visit Record
        await connection.query(`INSERT INTO Visit_Record (Visit_ID, Visitor_ID, Date_of_Visit, Rating) VALUES 
            (801, 701, '2025-05-14', 5),
            (802, 702, '2025-05-15', 4),
            (803, 703, '2025-05-16', 5),
            (804, 704, '2025-05-17', 3),
            (805, 705, '2025-05-18', 5)
        `);

        // 11. Donation
        await connection.query(`INSERT INTO Donation_Record (Donation_No, Donor_Name, Amount, Donation_Date) VALUES 
            (901, 'Wayne Enterprises', 250000, '2025-01-10'),
            (902, 'Stark Industries', 500000, '2025-02-15'),
            (903, 'Anonymous', 15000, '2025-03-20'),
            (904, 'LexCorp', 100000, '2025-04-01'),
            (905, 'Daily Planet', 5000, '2025-04-10')
        `);

        await connection.query("SET FOREIGN_KEY_CHECKS = 1");

        console.log("Demo Data Seeded Successfully! The Application is now packed with data for your teacher's demo!");
        process.exit(0);

    } catch (err) {
        console.error("Failed to seed database:", err);
        process.exit(1);
    }
}

seedDB();
