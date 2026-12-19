import pool from '../config.js';

async function addUsernameToAchievements() {
    try {
        const connection = await pool.getConnection();
        
        try {
            const alterTableQuery = `
                ALTER TABLE achievements 
                ADD COLUMN IF NOT EXISTS username VARCHAR(255),
                ADD INDEX idx_username (username)
            `;
            
            await connection.execute(alterTableQuery);
            console.log('✓ Username column added to achievements table successfully');
            
            connection.release();
            process.exit(0);
        } catch (error) {
            console.error('Error altering table:', error.message);
            connection.release();
            process.exit(1);
        }
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

addUsernameToAchievements();
