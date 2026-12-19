/* ===================================
<<<<<<< HEAD
   DATABASE CONFIGURATION - Supabase (PostgreSQL)
   =================================== */

/* The app used to run on MySQL (mysql2). This file now connects to the Supabase
   Postgres database "The Project Hub" with node-postgres (pg), but keeps the
   same interface the routes and scripts already use:

     const connection = await pool.getConnection();
     const [rows]   = await connection.execute('SELECT ... WHERE id = ?', [id]);
     const [result] = await connection.execute('INSERT INTO ...', [...]);
     result.insertId / result.affectedRows
     connection.release();
     error.code === 'ER_DUP_ENTRY'

   so no route code had to be rewritten. */

import pg from 'pg';
import './env.js';

const { Pool, types } = pg;

/* ===================================
   VALUE TYPES (match what mysql2 returned before)
   =================================== */

/* timestamp (without time zone): stored in UTC, returned as a JS Date in UTC
   (mysql2 used timezone 'Z'; pg would otherwise read it as local time) */
types.setTypeParser(1114, (value) => new Date(value.replace(' ', 'T') + 'Z'));

/* date: returned as a JS Date at UTC midnight, like mysql2 did */
types.setTypeParser(1082, (value) => new Date(value + 'T00:00:00Z'));

/* json / jsonb (projects.highlights, projects.challenges, users.skills):
   returned as the raw JSON string, because the code calls JSON.parse() on it */
types.setTypeParser(114, (value) => value);
types.setTypeParser(3802, (value) => value);

/* ===================================
   CONNECTION SETTINGS (from main_dir/.env)
   =================================== */

/* The SUPABASE_DB_* values in .env win. DATABASE_URL is only a fallback,
   because Windows may already have a DATABASE_URL from another project. */
const dbConfig = process.env.SUPABASE_DB_HOST
    ? {
        host: process.env.SUPABASE_DB_HOST,
        port: Number(process.env.SUPABASE_DB_PORT) || 5432,
        database: process.env.SUPABASE_DB_NAME || 'postgres',
        user: process.env.SUPABASE_DB_USER,
        password: process.env.SUPABASE_DB_PASSWORD
    }
    : { connectionString: process.env.DATABASE_URL };

/* Host shown in startup logs (never the password) */
const dbHostLabel = process.env.SUPABASE_DB_HOST
    || (process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL).hostname : 'localhost');

const pgPool = new Pool({
    ...dbConfig,
    /* Supabase only accepts encrypted connections */
    ssl: { rejectUnauthorized: false },
    /* Maximum number of connections in the pool (same as before) */
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000
});

/* Log (don't crash on) errors from idle connections, e.g. a dropped network */
pgPool.on('error', (error) => {
    console.error('✗ Database connection error:', error.message);
});

/* ===================================
   MYSQL-STYLE QUERY HELPERS
   =================================== */

/* Turn MySQL "?" placeholders into Postgres "$1, $2, ..." (skipping any "?"
   inside quoted strings), drop MySQL `backticks`, and make INSERTs return the
   new row's id so result.insertId keeps working. */
function toPostgres(sql) {
    let out = '';
    let index = 0;
    let quote = null;

    for (const char of sql) {
        if (quote) {
            out += char;
            if (char === quote) quote = null;
        } else if (char === "'" || char === '"') {
            quote = char;
            out += char;
        } else if (char === '`') {
            /* MySQL identifier quotes: not needed in Postgres */
        } else if (char === '?') {
            index += 1;
            out += '$' + index;
        } else {
            out += char;
        }
    }

    if (/^\s*INSERT\s+INTO\s/i.test(out) && !/\bRETURNING\b/i.test(out)) {
        out = out.replace(/;?\s*$/, '') + ' RETURNING id';
    }

    return out;
}

/* mysql2 turned true/false into 1/0 and refused undefined; do the same */
function toParams(params = []) {
    return params.map((value) => {
        if (value === undefined) return null;
        if (value === true) return 1;
        if (value === false) return 0;
        return value;
    });
}

/* Give Postgres errors the MySQL codes the routes check for */
function toMysqlError(error) {
    if (error && error.code === '23505') {
        error.pgCode = error.code;
        error.code = 'ER_DUP_ENTRY';
    }
    return error;
}

/* Run a query and return results in mysql2's [rows, fields] shape */
async function run(client, sql, params) {
    try {
        const result = await client.query(toPostgres(sql), toParams(params));

        if (result.command === 'SELECT') {
            return [result.rows, result.fields];
        }

        /* INSERT / UPDATE / DELETE: mysql2's ResultSetHeader */
        return [{
            insertId: result.command === 'INSERT' && result.rows[0] ? result.rows[0].id : undefined,
            affectedRows: result.rowCount,
            changedRows: result.rowCount,
            rows: result.rows
        }, result.fields];
    } catch (error) {
        throw toMysqlError(error);
    }
}

/* Wrap a pooled client so it looks like a mysql2 connection */
function wrapClient(client) {
    return {
        execute: (sql, params) => run(client, sql, params),
        query: (sql, params) => run(client, sql, params),
        ping: () => client.query('SELECT 1'),
        beginTransaction: () => client.query('BEGIN'),
        commit: () => client.query('COMMIT'),
        rollback: () => client.query('ROLLBACK'),
        release: () => client.release()
    };
}

/* ===================================
   POOL (exported - same API as the old mysql2 pool)
   =================================== */

const pool = {
    getConnection: async () => wrapClient(await pgPool.connect()),
    execute: (sql, params) => run(pgPool, sql, params),
    query: (sql, params) => run(pgPool, sql, params),
    end: () => pgPool.end()
};

=======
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
>>>>>>> origin/main
export default pool;

/* ===================================
   CONNECTION VERIFICATION
   =================================== */

<<<<<<< HEAD
/* Test the database connection on application startup */
export async function testConnection() {
    try {
        const connection = await pool.getConnection();
        await connection.ping();
        connection.release();
        console.log(`✓ Database connection successful (${dbHostLabel})`);
        return true;
    } catch (error) {
        console.error(`✗ Database connection failed (${dbHostLabel}):`, error.message);
        if (process.env.SUPABASE_DB_HOST && !process.env.SUPABASE_DB_PASSWORD) {
            console.error('  SUPABASE_DB_PASSWORD is empty in main_dir/.env - add your Supabase database password.');
        }
=======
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
>>>>>>> origin/main
        return false;
    }
}
