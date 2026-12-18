/* ===================================
   DATABASE CONFIGURATION
   =================================== */

/* Import mysql2 with promise support for async/await functionality */
import mysql from 'mysql2/promise.js';
import './env.js';



/* Database connection configuration object */
const dbConfig = {
    /* Database server hostname - usually localhost for local development */
    host: process.env.DB_HOST || 'localhost',

    /* Database username - default is 'root' for XAMPP/Wamp/Mamp */
    user: process.env.DB_USER || 'root',

    /* Database password - usually empty for local development */
    password: process.env.DB_PASSWORD || '',

    /* Database name - create this in phpMyAdmin before running */
    database: process.env.DB_NAME || 'image_store',

    /* Connection pool size - number of concurrent connections */
    waitForConnections: true,

    /* Maximum number of connections in pool */
    connectionLimit: 10,

    /* Maximum number of connections to queue waiting for a connection */
    queueLimit: 0,

    /* Enable support for multiple statements in a single query */
    multipleStatements: false,

    /* Use timezone for timestamps */
    timezone: 'Z',

    /* Support for DECIMAL data type */
    supportBigNumbers: true,

    /* Convert BIGINT to JavaScript number or BigInt */
    bigNumberStrings: true
};

/* Create connection pool for efficient database access */
const pool = mysql.createPool(dbConfig);

/* Export pool for use in route handlers */
export default pool;

/* ===================================
   CONNECTION VERIFICATION
   =================================== */

/* Function to test database connection on application startup */
export async function testConnection() {
    try {
        /* Get a connection from the pool */
        const connection = await pool.getConnection();

        /* Test the connection by running a simple query */
        await connection.ping();

        /* Release connection back to pool */
        connection.release();

        /* Log success message */
        console.log('✓ Database connection successful');

        /* Return true if connection works */
        return true;
    } catch (error) {
        /* Log error message */
        console.error('✗ Database connection failed:', error.message);

        /* Return false if connection fails */
        return false;
    }
}
