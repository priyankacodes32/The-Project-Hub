import pool from '../config.js';

async function setupProjectFilesTable() {
    try {
        const connection = await pool.getConnection();

        try {
            console.log('Setting up project_files table...');

            // Create project_files table
            const createTableQuery = `
                CREATE TABLE IF NOT EXISTS project_files (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    project_id INT NOT NULL,
                    file_name VARCHAR(255) NOT NULL,
                    file_path VARCHAR(500) NOT NULL,
                    file_url VARCHAR(500) NOT NULL,
                    file_type VARCHAR(100) NOT NULL,
                    file_size INT NOT NULL,
                    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                    INDEX idx_project_id (project_id),
                    INDEX idx_upload_date (upload_date)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
            `;

            await connection.execute(createTableQuery);
            console.log('✅ project_files table created successfully!');

            // Check if table was created
            const [tables] = await connection.execute(
                "SHOW TABLES LIKE 'project_files'"
            );

            if (tables.length > 0) {
                console.log('✅ project_files table verified in database');

                // Show table structure
                const [columns] = await connection.execute(
                    "DESCRIBE project_files"
                );

                console.log('\n📋 Table structure:');
                console.table(columns.map(col => ({
                    Field: col.Field,
                    Type: col.Type,
                    Null: col.Null,
                    Key: col.Key,
                    Default: col.Default,
                    Extra: col.Extra
                })));
            } else {
                console.log('❌ project_files table was not created');
            }

        } finally {
            connection.release();
        }

    } catch (error) {
        console.error('❌ Error setting up project_files table:', error);
        process.exit(1);
    }
}

// Run the setup
setupProjectFilesTable().then(() => {
    console.log('\n🎉 Project files table setup completed!');
    console.log('You can now upload files to projects.');
    process.exit(0);
}).catch((error) => {
    console.error('❌ Setup failed:', error);
    process.exit(1);
});