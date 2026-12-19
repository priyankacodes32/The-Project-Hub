/* ===================================
   MAIN EXPRESS SERVER FILE
   =================================== */

/* Import required modules */
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { serverDir } from './env.js';
import { testConnection } from './config.js';
import routes from './routes/index.js';

/* ===================================
   CONFIGURATION & SETUP
   =================================== */

/* Route handlers and multer use cwd-relative paths ('./uploads/...'), so always
   run from server/ regardless of where `node` was launched. */
process.chdir(serverDir);

/* Frontend folders (main_dir/frontend/client and main_dir/frontend/admin) */
const CLIENT_DIR = path.resolve(serverDir, '..', 'frontend', 'client');
const ADMIN_DIR = path.resolve(serverDir, '..', 'frontend', 'admin');

/* Create Express application instance */
const app = express();

/* Port comes from .env (PORT); 5000 avoids clashing with other dev servers on 3000 */
const PORT = Number(process.env.PORT) || 5000;

/* ===================================
   MIDDLEWARE SETUP
   =================================== */

/* Enable CORS (Cross-Origin Resource Sharing) for all routes */
app.use(cors());

/* Middleware to parse JSON request bodies with increased limit for base64 images */
app.use(express.json({ limit: '50mb' }));

/* Middleware to parse URL-encoded request bodies */
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

/* Serve the client frontend (HTML, CSS, JS) - server source is no longer exposed */
app.use(express.static(CLIENT_DIR));

/* Serve the admin frontend under /admin */
app.use('/admin', express.static(ADMIN_DIR));

/* Serve uploaded files (server/uploads) */
app.use('/uploads', express.static(path.join(serverDir, 'uploads')));

/* Create temp directory if it doesn't exist (for multer uploads) */
if (!fs.existsSync('./temp')) {
    fs.mkdirSync('./temp', { recursive: true });
}

/* Create uploads directory if it doesn't exist */
if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads', { recursive: true });
}

/* ===================================
   ROUTES
   =================================== */

/* Mount API routes at /api prefix */
app.use('/api', routes);

/* Serve landing page at root URL */
app.get('/', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'landing.html'));
});

/* Serve user home page */
app.get('/userhome', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'userhome.html'));
});

/* Serve projects page */
app.get('/projects', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'projects.html'));
});

/* Serve achievements page */
app.get('/achievements', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'achievements.html'));
});

/* Serve profile page */
app.get('/profile', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'profile.html'));
});

/* Serve about page */
app.get('/about', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'about.html'));
});

/* Serve gallery page */
app.get('/gallery', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'image-gallery.html'));
});

/* Serve notifications page */
app.get('/notifications', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'notifications.html'));
});

/* Keep dashboard for backwards compatibility */
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(CLIENT_DIR, 'dashboard.html'));
});

/* Serve admin dashboard */
app.get('/admin/admin-dashboard.html', (req, res) => {
    res.sendFile(path.join(ADMIN_DIR, 'admin-dashboard.html'));
});

/* ===================================
   ERROR HANDLING MIDDLEWARE
   =================================== */

/* Middleware to handle 404 errors (route not found) */
app.use((req, res) => {
    /* Send 404 error response */
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path
    });
});

/* Global error handling middleware */
app.use((error, req, res, next) => {
    /* Log error to console for debugging */
    console.error('Server error:', error);

    /* Send error response */
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'An error occurred'
    });
});

/* ===================================
   SERVER STARTUP
   =================================== */

/* Start the Express server */
const server = app.listen(PORT, async () => {
    /* Log server startup message */
    console.log(`\n✓ Server running on http://localhost:${PORT}`);

    /* Test database connection on startup */
    const dbConnected = await testConnection();

    /* Log connection status */
    if (dbConnected) {
        console.log('✓ Ready to receive requests\n');
    } else {
        console.log('⚠ Database not connected - some features may not work\n');
    }
});

/* Fail with a clear message instead of an unhandled 'error' event (e.g. EADDRINUSE) */
server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`\n✗ Port ${PORT} is already in use by another program.`);
        console.error('  Stop that program, or set a different PORT in main_dir/.env and restart.\n');
    } else {
        console.error('✗ Server failed to start:', error.message);
    }
    process.exit(1);
});

/* Handle graceful shutdown on SIGTERM signal */
process.on('SIGTERM', () => {
    /* Log shutdown message */
    console.log('SIGTERM signal received: closing HTTP server');

    /* The server will automatically close all connections */
    process.exit(0);
});

/* ===================================
   CLEANUP ON APPLICATION EXIT
   =================================== */

/* Clean up temporary files on exit */
process.on('exit', () => {
    /* Remove temp directory on application exit */
    try {
        if (fs.existsSync('./temp')) {
            fs.rmSync('./temp', { recursive: true, force: true });
        }
    } catch (error) {
        /* Silently fail if cleanup doesn't work */
    }
});
