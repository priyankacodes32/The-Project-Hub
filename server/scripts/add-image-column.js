import mysql from 'mysql2/promise';
import '../env.js';


async function addImageColumn() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'image_store'
        });

        console.log('Connected to database...');

        const alterTableQuery = `
            ALTER TABLE achievements 
            ADD COLUMN IF NOT EXISTS image_path VARCHAR(500)
        `;

        await connection.execute(alterTableQuery);
        console.log('✓ image_path column added/verified successfully');

        const describeQuery = 'DESCRIBE achievements';
        const [columns] = await connection.execute(describeQuery);
        console.log('\nUpdated table structure:');
        columns.forEach(column => {
            console.log(`  - ${column.Field}: ${column.Type}`);
        });

        await connection.end();
        console.log('\n✓ Database update completed successfully');
    } catch (error) {
        console.error('✗ Error updating achievements table:', error.message);
        process.exit(1);
    }
}

addImageColumn();
