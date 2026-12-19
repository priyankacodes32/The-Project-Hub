import mysql from 'mysql2/promise';
import '../env.js';


async function setupAnnouncementsTable() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'image_store'
        });

        console.log('Connected to database...');

        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS announcements (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description LONGTEXT NOT NULL,
                created_by VARCHAR(100) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_created_at (created_at)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `;

        await connection.execute(createTableQuery);
        console.log('✓ Announcements table created/verified successfully');

        const describeQuery = 'DESCRIBE announcements';
        const [columns] = await connection.execute(describeQuery);
        console.log('\nTable structure:');
        columns.forEach(column => {
            console.log(`  - ${column.Field}: ${column.Type}`);
        });

        await connection.end();
        console.log('\n✓ Database setup completed successfully');
    } catch (error) {
        console.error('✗ Error setting up announcements table:', error.message);
        process.exit(1);
    }
}

setupAnnouncementsTable();
