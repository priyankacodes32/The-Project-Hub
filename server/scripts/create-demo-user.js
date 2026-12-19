import pool from '../config.js';

async function createDemoUser() {
    try {
        const connection = await pool.getConnection();

        try {
            // Check if demo user already exists
            const checkQuery = 'SELECT id FROM users WHERE username = ?';
            const [existing] = await connection.execute(checkQuery, ['demo']);

            if (existing.length > 0) {
                console.log('✓ Demo user already exists');
                connection.release();
                return;
            }

            // Create demo user
            const insertQuery = `
                INSERT INTO users (full_name, username, email, password, role)
                VALUES (?, ?, ?, ?, ?)
            `;

            const values = [
                'Demo User',
                'demo',
                'demo@example.com',
                'demo123', // Plain text password for demo purposes
                'user'
            ];

            await connection.execute(insertQuery, values);
            console.log('✓ Demo user created successfully');
            console.log('Username: demo');
            console.log('Password: demo123');

            connection.release();

        } catch (error) {
            console.error('Error creating demo user:', error.message);
            connection.release();
            process.exit(1);
        }
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

createDemoUser();