import pool from '../config.js';

async function setupProjectsTable() {
    try {
        const connection = await pool.getConnection();
        
        try {
            const createTableQuery = `
                CREATE TABLE IF NOT EXISTS projects (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    project_title VARCHAR(255) NOT NULL UNIQUE,
                    project_definition VARCHAR(500),
                    project_description TEXT NOT NULL,
                    cover_image LONGTEXT NOT NULL,
                    status VARCHAR(50) NOT NULL DEFAULT 'On progress',
                    github_url VARCHAR(500),
                    category VARCHAR(100) NOT NULL,
                    is_group_project TINYINT(1) DEFAULT 0,
                    project_role VARCHAR(255),
                    project_learnings TEXT NOT NULL,
                    start_date DATE,
                    end_date DATE,
                    is_tech_project TINYINT(1) DEFAULT 0,
                    design_technologies VARCHAR(500),
                    frontend_technologies VARCHAR(500),
                    backend_technologies VARCHAR(500),
                    highlights JSON,
                    challenges JSON,
                    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_status (status),
                    INDEX idx_category (category),
                    INDEX idx_created_date (created_date)
                )
            `;
            
            await connection.execute(createTableQuery);
            console.log('✓ Projects table created successfully');
            
            connection.release();
            process.exit(0);
        } catch (error) {
            console.error('Error creating table:', error.message);
            connection.release();
            process.exit(1);
        }
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

setupProjectsTable();
