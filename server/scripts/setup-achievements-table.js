import mysql from 'mysql2/promise';
import '../env.js';


async function setupAchievementsTable() {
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
            CREATE TABLE IF NOT EXISTS achievements (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description LONGTEXT NOT NULL,
                icon VARCHAR(10) DEFAULT '🏆',
                image_path VARCHAR(500),
                category VARCHAR(100),
                date_achieved DATE NOT NULL,
                created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_date_achieved (date_achieved),
                INDEX idx_category (category)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        `;

        await connection.execute(createTableQuery);
        console.log('✓ Achievements table created/verified successfully');

        const describeQuery = 'DESCRIBE achievements';
        const [columns] = await connection.execute(describeQuery);
        console.log('\nTable structure:');
        columns.forEach(column => {
            console.log(`  - ${column.Field}: ${column.Type}`);
        });

        await connection.end();
        console.log('\n✓ Database setup completed successfully');
    } catch (error) {
        console.error('✗ Error setting up achievements table:', error.message);
        process.exit(1);
    }
}

setupAchievementsTable();
