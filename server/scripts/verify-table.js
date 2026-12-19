import pool from '../config.js';

async function verifyTable() {
    try {
        const connection = await pool.getConnection();
        
        const [result] = await connection.execute("SHOW TABLES LIKE 'projects'");
        
        if (result.length > 0) {
            console.log('✓ Projects table EXISTS');
            
            const [columns] = await connection.execute("DESCRIBE projects");
            console.log('\nColumns in projects table:');
            columns.forEach(col => {
                console.log(`  - ${col.Field} (${col.Type})`);
            });
        } else {
            console.log('✗ Projects table NOT FOUND');
        }
        
        connection.release();
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

verifyTable();
