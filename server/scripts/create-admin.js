/* Creates (or updates) the admin account defined in main_dir/.env:
   ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_FULL_NAME, ADMIN_PASSWORD.
   The password is stored bcrypt-hashed in the users table; it never reaches the browser.
   Run: npm run seed:admin   (from main_dir or main_dir/server) */
import bcrypt from 'bcryptjs';
import pool from '../config.js';

const { ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
const ADMIN_FULL_NAME = process.env.ADMIN_FULL_NAME || 'Administrator';

async function createAdmin() {
    if (!ADMIN_USERNAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
        console.error('✗ Set ADMIN_USERNAME, ADMIN_EMAIL and ADMIN_PASSWORD in main_dir/.env first.');
        process.exit(1);
    }
    if (ADMIN_PASSWORD.length < 12) {
        console.error('✗ ADMIN_PASSWORD must be at least 12 characters.');
        process.exit(1);
    }

    const connection = await pool.getConnection();
    try {
        const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
        const [existing] = await connection.execute(
            'SELECT id FROM users WHERE username = ?',
            [ADMIN_USERNAME]
        );

        if (existing.length > 0) {
            await connection.execute(
                "UPDATE users SET email = ?, password = ?, role = 'admin' WHERE id = ?",
                [ADMIN_EMAIL, hash, existing[0].id]
            );
            console.log(`✓ Admin "${ADMIN_USERNAME}" updated (password and role refreshed from .env)`);
        } else {
            await connection.execute(
                "INSERT INTO users (full_name, username, email, password, role) VALUES (?, ?, ?, ?, 'admin')",
                [ADMIN_FULL_NAME, ADMIN_USERNAME, ADMIN_EMAIL, hash]
            );
            console.log(`✓ Admin "${ADMIN_USERNAME}" created`);
        }
    } catch (error) {
        console.error('✗ Could not create admin:', error.message);
        process.exitCode = 1;
    } finally {
        connection.release();
        await pool.end();
    }
}

createAdmin();
