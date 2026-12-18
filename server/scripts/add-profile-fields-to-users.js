import pool from '../config.js';

async function addProfileFieldsToUsers() {
    try {
        const connection = await pool.getConnection();

        try {
            const columns = [
                { name: 'phone', definition: 'ALTER TABLE users ADD COLUMN phone VARCHAR(50)' },
                { name: 'country', definition: 'ALTER TABLE users ADD COLUMN country VARCHAR(100)' },
                { name: 'gender', definition: 'ALTER TABLE users ADD COLUMN gender VARCHAR(20)' },
                { name: 'github_url', definition: 'ALTER TABLE users ADD COLUMN github_url VARCHAR(255)' },
                { name: 'linkedin_url', definition: 'ALTER TABLE users ADD COLUMN linkedin_url VARCHAR(255)' },
                { name: 'twitter_url', definition: 'ALTER TABLE users ADD COLUMN twitter_url VARCHAR(255)' },
                { name: 'instagram_url', definition: 'ALTER TABLE users ADD COLUMN instagram_url VARCHAR(255)' },
                { name: 'bio', definition: 'ALTER TABLE users ADD COLUMN bio TEXT' },
                { name: 'skills', definition: 'ALTER TABLE users ADD COLUMN skills JSON' }
            ];

            for (const col of columns) {
                try {
                    await connection.execute(col.definition);
                    console.log(`✓ Column ${col.name} added successfully`);
                } catch (error) {
                    if (error.code === 'ER_DUP_FIELDNAME') {
                        console.log(`ℹ Column ${col.name} already exists`);
                    } else {
                        throw error;
                    }
                }
            }

            console.log('\n✓ Profile fields migration completed successfully');
            connection.release();
            process.exit(0);
        } catch (error) {
            console.error('Error during migration:', error.message);
            connection.release();
            process.exit(1);
        }
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

addProfileFieldsToUsers();
