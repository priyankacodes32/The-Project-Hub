import pool from '../config.js';

async function migrateProjectsTable() {
    try {
        const connection = await pool.getConnection();
        
        try {
            const columns = [
                { name: 'project_definition', definition: 'ALTER TABLE projects ADD COLUMN project_definition VARCHAR(500) AFTER project_title' },
                { name: 'start_date', definition: 'ALTER TABLE projects ADD COLUMN start_date DATE AFTER project_learnings' },
                { name: 'end_date', definition: 'ALTER TABLE projects ADD COLUMN end_date DATE AFTER start_date' },
                { name: 'is_tech_project', definition: 'ALTER TABLE projects ADD COLUMN is_tech_project TINYINT(1) DEFAULT 0 AFTER end_date' },
                { name: 'design_technologies', definition: 'ALTER TABLE projects ADD COLUMN design_technologies VARCHAR(500) AFTER is_tech_project' },
                { name: 'frontend_technologies', definition: 'ALTER TABLE projects ADD COLUMN frontend_technologies VARCHAR(500) AFTER design_technologies' },
                { name: 'backend_technologies', definition: 'ALTER TABLE projects ADD COLUMN backend_technologies VARCHAR(500) AFTER frontend_technologies' },
                { name: 'highlights', definition: 'ALTER TABLE projects ADD COLUMN highlights JSON AFTER backend_technologies' },
                { name: 'challenges', definition: 'ALTER TABLE projects ADD COLUMN challenges JSON AFTER highlights' }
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
            
            console.log('\n✓ Database migration completed successfully');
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

migrateProjectsTable();
