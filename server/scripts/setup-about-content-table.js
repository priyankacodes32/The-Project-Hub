import mysql from 'mysql2/promise';
import '../env.js';


async function createAboutContentTable() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        const query = `
        CREATE TABLE IF NOT EXISTS about_content (
            id INT AUTO_INCREMENT PRIMARY KEY,
            content LONGTEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
        `;

        await connection.execute(query);
        console.log('✓ About content table created successfully');
        await connection.end();
    } catch (error) {
        console.error('Error creating about content table:', error.message);
        process.exit(1);
    }
}

createAboutContentTable();
