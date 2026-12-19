/* ===================================
   ROUTE HANDLERS FOR IMAGE GALLERY
   =================================== */

/* Import required modules */
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import pool from '../config.js';
import upload, { uploadProjectFiles } from '../multer-config.js';

/* Create Express router for organizing routes */
const router = express.Router();

/* ===================================
   PROJECT ROUTES
   =================================== */

/* Route to get all projects */
router.get('/projects', async (req, res) => {
    try {
        const { username } = req.query;
        
        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required',
                projects: []
            });
        }
        
        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT 
                    id, 
                    project_title, 
                    project_definition,
                    project_description, 
                    cover_image, 
                    status, 
                    github_url, 
                    category, 
                    is_group_project, 
                    project_role, 
                    project_learnings,
                    start_date,
                    end_date,
                    is_tech_project,
                    design_technologies,
                    frontend_technologies,
                    backend_technologies,
                    highlights,
                    challenges,
                    created_date AS created_at
                FROM projects
                WHERE username = ?
                ORDER BY created_date DESC
            `;
            const [projects] = await connection.execute(query, [username]);
            
            res.json({
                success: true,
                message: projects.length > 0 ? 'Projects fetched successfully' : 'No projects found',
                projects: projects
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Projects fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch projects: ' + error.message,
            projects: []
        });
    }
});

/* Route to create a new project */
router.post('/projects', async (req, res) => {
    try {
        const {
            projectTitle,
            projectDefinition,
            projectDescription,
            coverImage,
            status,
            githubUrl,
            category,
            isGroupProject,
            projectRole,
            projectLearnings,
            startDate,
            endDate,
            isTechProject,
            designTechnologies,
            frontendTechnologies,
            backendTechnologies,
            highlights,
            challenges,
            username
        } = req.body;

        if (!projectTitle || !projectTitle.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project title is required'
            });
        }

        if (!projectDescription || !projectDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project description is required'
            });
        }

        if (!coverImage) {
            return res.status(400).json({
                success: false,
                message: 'Cover image is required'
            });
        }

        if (!status || !['Completed', 'On progress'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Valid status is required'
            });
        }

        if (!category) {
            return res.status(400).json({
                success: false,
                message: 'Category is required'
            });
        }

        if (!projectLearnings || !projectLearnings.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project learnings are required'
            });
        }

        if (isGroupProject && (!projectRole || !projectRole.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Project role is required for group projects'
            });
        }

        if (!username || !username.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const query = `
                INSERT INTO projects 
                (project_title, project_definition, project_description, cover_image, status, github_url, category, is_group_project, project_role, project_learnings, start_date, end_date, is_tech_project, design_technologies, frontend_technologies, backend_technologies, highlights, challenges, username)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;
            
            const result = await connection.execute(query, [
                projectTitle.trim(),
                projectDefinition || null,
                projectDescription.trim(),
                coverImage,
                status,
                githubUrl || '',
                category,
                isGroupProject ? 1 : 0,
                projectRole || '',
                projectLearnings.trim(),
                startDate || null,
                endDate || null,
                isTechProject ? 1 : 0,
                designTechnologies || null,
                frontendTechnologies || null,
                backendTechnologies || null,
                highlights ? JSON.stringify(highlights) : null,
                challenges ? JSON.stringify(challenges) : null,
                username.trim()
            ]);

            res.json({
                success: true,
                message: 'Project created successfully',
                projectId: result[0].insertId,
                projectTitle: projectTitle.trim()
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Create project error:', error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Project with this title already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Failed to create project: ' + error.message
        });
    }
});

/* Route to get a specific project by ID */
router.get('/projects/:id', async (req, res) => {
    try {
        const projectId = req.params.id;
        
        if (!projectId || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID'
            });
        }

        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT 
                    id, 
                    project_title,
                    project_definition, 
                    project_description, 
                    cover_image, 
                    status, 
                    github_url, 
                    category, 
                    is_group_project, 
                    project_role, 
                    project_learnings,
                    start_date,
                    end_date,
                    is_tech_project,
                    design_technologies,
                    frontend_technologies,
                    backend_technologies,
                    highlights,
                    challenges,
                    created_date AS created_at
                FROM projects
                WHERE id = ?
            `;
            const [projects] = await connection.execute(query, [projectId]);
            
            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            res.json({
                success: true,
                message: 'Project fetched successfully',
                project: projects[0]
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Project fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch project: ' + error.message
        });
    }
});

/* Route to delete a project */
router.delete('/projects/:id', async (req, res) => {
    try {
        const projectId = req.params.id;
        const { username } = req.query;

        if (!projectId || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID'
            });
        }

        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const projectQuery = 'SELECT id FROM projects WHERE id = ? AND username = ?';
            const [projects] = await connection.execute(projectQuery, [projectId, username]);

            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            const deleteQuery = 'DELETE FROM projects WHERE id = ?';
            await connection.execute(deleteQuery, [projectId]);

            res.json({
                success: true,
                message: 'Project deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete project: ' + error.message
        });
    }
});

/* Route to update a project */
router.put('/projects/:id', async (req, res) => {
    try {
        const projectId = req.params.id;
        
        if (!projectId || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID'
            });
        }

        const {
            projectTitle,
            projectDefinition,
            projectDescription,
            coverImage,
            status,
            githubUrl,
            category,
            isGroupProject,
            projectRole,
            projectLearnings,
            startDate,
            endDate,
            isTechProject,
            designTechnologies,
            frontendTechnologies,
            backendTechnologies,
            highlights,
            challenges,
            username
        } = req.body;

        if (!projectTitle || !projectTitle.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project title is required'
            });
        }

        if (!projectDescription || !projectDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project description is required'
            });
        }

        if (!status || !['Completed', 'On progress'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Valid status is required'
            });
        }

        if (!category) {
            return res.status(400).json({
                success: false,
                message: 'Category is required'
            });
        }

        if (!projectLearnings || !projectLearnings.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Project learnings are required'
            });
        }

        if (isGroupProject && (!projectRole || !projectRole.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Project role is required for group projects'
            });
        }

        if (!username || !username.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const projectQuery = 'SELECT id FROM projects WHERE id = ? AND username = ?';
            const [projects] = await connection.execute(projectQuery, [projectId, username]);

            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            const updateQuery = `
                UPDATE projects
                SET project_title = ?, 
                    project_definition = ?,
                    project_description = ?, 
                    cover_image = COALESCE(?, cover_image),
                    status = ?, 
                    github_url = ?, 
                    category = ?, 
                    is_group_project = ?, 
                    project_role = ?, 
                    project_learnings = ?,
                    start_date = ?,
                    end_date = ?,
                    is_tech_project = ?,
                    design_technologies = ?,
                    frontend_technologies = ?,
                    backend_technologies = ?,
                    highlights = ?,
                    challenges = ?
                WHERE id = ?
            `;
            
            await connection.execute(updateQuery, [
                projectTitle.trim(),
                projectDefinition || null,
                projectDescription.trim(),
                coverImage || null,
                status,
                githubUrl || '',
                category,
                isGroupProject ? 1 : 0,
                projectRole || '',
                projectLearnings.trim(),
                startDate || null,
                endDate || null,
                isTechProject ? 1 : 0,
                designTechnologies || null,
                frontendTechnologies || null,
                backendTechnologies || null,
                highlights ? JSON.stringify(highlights) : null,
                challenges ? JSON.stringify(challenges) : null,
                projectId
            ]);

            res.json({
                success: true,
                message: 'Project updated successfully',
                projectId: projectId,
                projectTitle: projectTitle.trim()
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update project: ' + error.message
        });
    }
});

/* ===================================
   PROJECT FILES ROUTES
   =================================== */

/* Route to get project files */
router.get('/projects/:id/files', async (req, res) => {
    try {
        const projectId = req.params.id;

        const connection = await pool.getConnection();
        try {
            // First check if project exists
            const projectQuery = 'SELECT id FROM projects WHERE id = ?';
            const [projects] = await connection.execute(projectQuery, [projectId]);

            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            // Get project files
            const filesQuery = `
                SELECT
                    id,
                    project_id,
                    file_name,
                    file_path,
                    file_url,
                    file_type,
                    file_size,
                    upload_date
                FROM project_files
                WHERE project_id = ?
                ORDER BY upload_date DESC
            `;
            const [files] = await connection.execute(filesQuery, [projectId]);

            res.json({
                success: true,
                message: files.length > 0 ? 'Files fetched successfully' : 'No files found',
                files: files
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Get project files error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch project files: ' + error.message
        });
    }
});

/* Route to upload project files */
router.post('/upload-project-files', uploadProjectFiles.array('files', 10), async (req, res) => {
    try {
        const projectId = req.body.project_id;

        if (!projectId) {
            return res.status(400).json({
                success: false,
                message: 'Project ID is required'
            });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No files uploaded'
            });
        }

        const connection = await pool.getConnection();
        try {
            // Check if project exists
            const projectQuery = 'SELECT id FROM projects WHERE id = ?';
            const [projects] = await connection.execute(projectQuery, [projectId]);

            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            const uploadedFiles = [];

            for (const file of req.files) {
                // Generate unique filename
                const uniqueName = crypto.randomBytes(16).toString('hex') + path.extname(file.originalname);
                const filePath = path.join('uploads', 'project-files', uniqueName);
                const fileUrl = `/uploads/project-files/${uniqueName}`;

                // Move file to project-files directory
                const projectFilesDir = path.join('uploads', 'project-files');
                if (!fs.existsSync(projectFilesDir)) {
                    fs.mkdirSync(projectFilesDir, { recursive: true });
                }

                fs.renameSync(file.path, filePath);

                // Save file info to database
                const insertQuery = `
                    INSERT INTO project_files
                    (project_id, file_name, file_path, file_url, file_type, file_size, upload_date)
                    VALUES (?, ?, ?, ?, ?, ?, NOW())
                `;

                const [result] = await connection.execute(insertQuery, [
                    projectId,
                    file.originalname,
                    filePath,
                    fileUrl,
                    file.mimetype,
                    file.size
                ]);

                uploadedFiles.push({
                    id: result.insertId,
                    file_name: file.originalname,
                    file_url: fileUrl,
                    file_type: file.mimetype,
                    file_size: file.size
                });
            }

            res.json({
                success: true,
                message: `${uploadedFiles.length} file(s) uploaded successfully`,
                files: uploadedFiles
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Upload project files error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload files: ' + error.message
        });
    }
});

/* Route to delete project file */
router.post('/delete-project-file', async (req, res) => {
    try {
        const { file_id } = req.body;

        if (!file_id) {
            return res.status(400).json({
                success: false,
                message: 'File ID is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            // Get file info before deleting
            const fileQuery = 'SELECT file_path FROM project_files WHERE id = ?';
            const [files] = await connection.execute(fileQuery, [file_id]);

            if (files.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'File not found'
                });
            }

            const filePath = files[0].file_path;

            // Delete file from filesystem
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            // Delete from database
            const deleteQuery = 'DELETE FROM project_files WHERE id = ?';
            await connection.execute(deleteQuery, [file_id]);

            res.json({
                success: true,
                message: 'File deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Delete project file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete file: ' + error.message
        });
    }
});

/* ===================================
   ACHIEVEMENTS ROUTES
   =================================== */

/* Route to get all achievements */
router.get('/achievements', async (req, res) => {
    try {
        const { username } = req.query;
        
        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required',
                achievements: []
            });
        }
        
        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT 
                    id, 
                    title, 
                    description, 
                    icon,
                    image_path,
                    category, 
                    date_achieved,
                    created_date
                FROM achievements
                WHERE username = ?
                ORDER BY date_achieved DESC
            `;
            const [achievements] = await connection.execute(query, [username]);
            
            res.json({
                success: true,
                message: achievements.length > 0 ? 'Achievements fetched successfully' : 'No achievements found',
                achievements: achievements
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Achievements fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch achievements: ' + error.message,
            achievements: []
        });
    }
});

/* Route to create a new achievement */
router.post('/achievements', upload.single('image'), async (req, res) => {
    try {
        console.log('Achievement POST request received');
        console.log('Body:', req.body);
        console.log('File:', req.file ? 'Yes' : 'No');
        
        const {
            title,
            description,
            category,
            date_achieved,
            username
        } = req.body;

        console.log('Extracted - Title:', title, 'Description:', description, 'Date:', date_achieved);

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Achievement title is required'
            });
        }

        if (!description || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Achievement description is required'
            });
        }

        if (!date_achieved) {
            return res.status(400).json({
                success: false,
                message: 'Achievement date is required'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Achievement image is required'
            });
        }

        if (!username || !username.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const imagePath = `/uploads/${req.file.filename}`;

        const connection = await pool.getConnection();
        try {
            const query = `
                INSERT INTO achievements 
                (title, description, image_path, category, date_achieved, username)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            
            const result = await connection.execute(query, [
                title.trim(),
                description.trim(),
                imagePath,
                category || null,
                date_achieved,
                username.trim()
            ]);

            res.json({
                success: true,
                message: 'Achievement created successfully',
                achievementId: result[0].insertId,
                title: title.trim()
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Create achievement error:', error);
        if (req.file) {
            try {
                fs.unlinkSync(`./uploads/${req.file.filename}`);
            } catch (e) {
                console.error('Error deleting uploaded file:', e);
            }
        }
        res.status(500).json({
            success: false,
            message: 'Failed to create achievement: ' + error.message
        });
    }
});

/* Route to get a specific achievement by ID */
router.get('/achievements/:id', async (req, res) => {
    try {
        const achievementId = req.params.id;
        
        if (!achievementId || achievementId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid achievement ID'
            });
        }

        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT
                    id,
                    title,
                    description,
                    icon,
                    image_path,
                    category,
                    date_achieved,
                    created_date
                FROM achievements
                WHERE id = ?
            `;
            const [achievements] = await connection.execute(query, [achievementId]);
            
            if (achievements.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Achievement not found'
                });
            }

            res.json({
                success: true,
                message: 'Achievement fetched successfully',
                achievement: achievements[0]
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Achievement fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch achievement: ' + error.message
        });
    }
});

/* Route to delete an achievement */
/* Route to update an achievement */
router.put('/achievements/:id', upload.single('image'), async (req, res) => {
    try {
        const achievementId = req.params.id;
        const { title, description, category, date_achieved, username } = req.body;

        if (!achievementId || achievementId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid achievement ID'
            });
        }

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Achievement title is required'
            });
        }

        if (!description || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Achievement description is required'
            });
        }

        if (!date_achieved) {
            return res.status(400).json({
                success: false,
                message: 'Achievement date is required'
            });
        }

        if (!username || !username.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const existingQuery = 'SELECT image_path FROM achievements WHERE id = ? AND username = ?';
            const [existing] = await connection.execute(existingQuery, [achievementId, username]);

            if (existing.length === 0) {
                if (req.file) {
                    try { fs.unlinkSync(`./uploads/${req.file.filename}`); } catch (e) { /* best effort */ }
                }
                return res.status(404).json({
                    success: false,
                    message: 'Achievement not found'
                });
            }

            let imagePath = existing[0].image_path;
            if (req.file) {
                if (imagePath && fs.existsSync(`.${imagePath}`)) {
                    fs.unlinkSync(`.${imagePath}`);
                }
                imagePath = `/uploads/${req.file.filename}`;
            }

            const updateQuery = `
                UPDATE achievements
                SET title = ?, description = ?, image_path = ?, category = ?, date_achieved = ?
                WHERE id = ?
            `;
            await connection.execute(updateQuery, [
                title.trim(),
                description.trim(),
                imagePath,
                category || null,
                date_achieved,
                achievementId
            ]);

            res.json({
                success: true,
                message: 'Achievement updated successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Update achievement error:', error);
        if (req.file) {
            try { fs.unlinkSync(`./uploads/${req.file.filename}`); } catch (e) { /* best effort */ }
        }
        res.status(500).json({
            success: false,
            message: 'Failed to update achievement: ' + error.message
        });
    }
});

router.delete('/achievements/:id', async (req, res) => {
    try {
        const achievementId = req.params.id;
        const { username } = req.query;

        if (!achievementId || achievementId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid achievement ID'
            });
        }

        if (!username) {
            return res.status(400).json({
                success: false,
                message: 'Username is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const achievementQuery = 'SELECT id, image_path FROM achievements WHERE id = ? AND username = ?';
            const [achievements] = await connection.execute(achievementQuery, [achievementId, username]);

            if (achievements.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Achievement not found'
                });
            }

            const imagePath = achievements[0].image_path;
            if (imagePath && fs.existsSync(`.${imagePath}`)) {
                fs.unlinkSync(`.${imagePath}`);
            }

            const deleteQuery = 'DELETE FROM achievements WHERE id = ? AND username = ?';
            await connection.execute(deleteQuery, [achievementId, username]);

            res.json({
                success: true,
                message: 'Achievement deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Delete achievement error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete achievement: ' + error.message
        });
    }
});

/* ===================================
   FOLDER ROUTES
   =================================== */

/* Route to get all folders */
router.get('/folders', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT 
                    f.id, 
                    f.folder_name, 
                    f.description, 
                    f.created_date,
                    COUNT(ig.id) as image_count
                FROM folders f
                LEFT JOIN image_gallery ig ON f.id = ig.folder_id
                GROUP BY f.id, f.folder_name
                ORDER BY f.created_date DESC
            `;
            const [folders] = await connection.execute(query);
            
            res.json({
                success: true,
                message: folders.length > 0 ? 'Folders fetched successfully' : 'No folders found',
                folders: folders
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Folders fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch folders: ' + error.message,
            folders: []
        });
    }
});

/* Route to create a new folder */
router.post('/folders', async (req, res) => {
    try {
        const { folder_name, description } = req.body;
        
        if (!folder_name || folder_name.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Folder name is required'
            });
        }
        
        const sanitizedName = folder_name.trim().replace(/[^a-zA-Z0-9_\s-]/g, '');
        
        if (!sanitizedName) {
            return res.status(400).json({
                success: false,
                message: 'Folder name contains invalid characters'
            });
        }
        
        const connection = await pool.getConnection();
        try {
            const query = 'INSERT INTO folders (folder_name, description) VALUES (?, ?)';
            const result = await connection.execute(query, [
                sanitizedName,
                description || ''
            ]);
            
            res.json({
                success: true,
                message: 'Folder created successfully',
                folderId: result[0].insertId,
                folder_name: sanitizedName
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Create folder error:', error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Folder with this name already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            message: 'Failed to create folder: ' + error.message
        });
    }
});

/* Route to get images in a specific folder */
router.get('/folders/:id/images', async (req, res) => {
    try {
        const folderId = req.params.id;
        
        if (!folderId || folderId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid folder ID',
                images: []
            });
        }
        
        const connection = await pool.getConnection();
        try {
            const folderQuery = 'SELECT id, folder_name FROM folders WHERE id = ?';
            const [folders] = await connection.execute(folderQuery, [folderId]);
            
            if (folders.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Folder not found',
                    images: []
                });
            }
            
            const imageQuery = `
                SELECT id, image_name, image_path, upload_date, file_size 
                FROM image_gallery 
                WHERE folder_id = ? 
                ORDER BY upload_date DESC
            `;
            const [rows] = await connection.execute(imageQuery, [folderId]);
            
            const images = [];
            for (const row of rows) {
                try {
                    const filePath = `./${row.image_path}`;
                    if (fs.existsSync(filePath)) {
                        const imageData = fs.readFileSync(filePath);
                        const base64 = imageData.toString('base64');
                        const ext = path.extname(row.image_path).toLowerCase();
                        const mimeTypes = {
                            '.jpg': 'image/jpeg',
                            '.jpeg': 'image/jpeg',
                            '.png': 'image/png',
                            '.gif': 'image/gif',
                            '.webp': 'image/webp'
                        };
                        const mimeType = mimeTypes[ext] || 'image/jpeg';
                        const dataUrl = `data:${mimeType};base64,${base64}`;
                        
                        images.push({
                            id: row.id,
                            name: row.image_name,
                            path: row.image_path,
                            dataUrl: dataUrl,
                            uploadDate: row.upload_date,
                            fileSize: row.file_size
                        });
                    }
                } catch (imageError) {
                    console.error(`Error processing image ${row.image_name}:`, imageError);
                }
            }
            
            res.json({
                success: true,
                message: images.length > 0 ? 'Images fetched successfully' : 'No images in this folder',
                images: images,
                folder: folders[0]
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Gallery fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch images: ' + error.message,
            images: []
        });
    }
});

/* Route to delete a folder */
router.delete('/folders/:id', async (req, res) => {
    try {
        const folderId = req.params.id;
        
        if (!folderId || folderId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid folder ID'
            });
        }
        
        const connection = await pool.getConnection();
        try {
            const folderQuery = 'SELECT id FROM folders WHERE id = ?';
            const [folders] = await connection.execute(folderQuery, [folderId]);
            
            if (folders.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Folder not found'
                });
            }
            
            const imageQuery = 'SELECT image_path FROM image_gallery WHERE folder_id = ?';
            const [images] = await connection.execute(imageQuery, [folderId]);
            
            for (const image of images) {
                const fullPath = `./${image.image_path}`;
                if (fs.existsSync(fullPath)) {
                    fs.unlinkSync(fullPath);
                }
            }
            
            const deleteQuery = 'DELETE FROM folders WHERE id = ?';
            await connection.execute(deleteQuery, [folderId]);
            
            res.json({
                success: true,
                message: 'Folder and all images deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Delete folder error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete folder: ' + error.message
        });
    }
});



/* ===================================
   UTILITY FUNCTIONS
   =================================== */

/* Function to sanitize folder name and prevent directory traversal attacks */
function sanitizeFolderName(folderName) {
    /* Replace spaces with underscores */
    let sanitized = folderName.replace(/\s+/g, '_');

    /* Remove any characters that aren't alphanumeric, dash, or underscore */
    sanitized = sanitized.replace(/[^a-zA-Z0-9_-]/g, '');

    /* Return empty string if no characters remain after sanitization */
    if (!sanitized) {
        return 'default';
    }

    /* Return sanitized folder name */
    return sanitized;
}

/* Function to get error message from upload error code */
function getUploadErrorMessage(error) {
    /* Check for specific multer error types */
    if (error.code === 'LIMIT_FILE_SIZE') {
        return 'File exceeds 5MB size limit';
    }

    /* Default error message */
    return error.message || 'Unknown upload error';
}

/* ===================================
   UPLOAD ROUTE - POST /api/upload
   =================================== */

/* Route handler for file upload */
router.post('/upload', upload.array('images', 50), async (req, res) => {
    try {
        const folderId = req.body.folder_id;
        
        if (!folderId || folderId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Folder ID is required',
                results: []
            });
        }

        const connection = await pool.getConnection();

        try {
            const folderQuery = 'SELECT id, folder_name FROM folders WHERE id = ?';
            const [folders] = await connection.execute(folderQuery, [folderId]);
            
            if (folders.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Folder not found',
                    results: []
                });
            }
            
            const folderName = folders[0].folder_name;
            const baseUploadDir = './uploads/';
            const folderPath = `${baseUploadDir}${folderName}/`;

            if (!fs.existsSync(baseUploadDir)) {
                fs.mkdirSync(baseUploadDir, { recursive: true });
            }

            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath, { recursive: true });
            }

            const uploadResults = [];

            for (const file of req.files) {
                try {
                    const filename = path.basename(file.filename);
                    const sourcePath = file.path;
                    const destPath = `${folderPath}${filename}`;
                    const dbPath = `uploads/${folderName}/${filename}`;

                    fs.renameSync(sourcePath, destPath);

                    const query = 'INSERT INTO image_gallery (folder_id, image_name, image_path, file_size) VALUES (?, ?, ?, ?)';
                    await connection.execute(query, [
                        folderId,
                        file.originalname,
                        dbPath,
                        file.size
                    ]);

                    uploadResults.push({
                        success: true,
                        file: file.originalname,
                        message: 'Image uploaded successfully',
                        path: dbPath
                    });
                } catch (fileError) {
                    uploadResults.push({
                        success: false,
                        file: file.originalname,
                        message: fileError.message
                    });

                    if (fs.existsSync(file.path)) {
                        fs.unlinkSync(file.path);
                    }
                }
            }

            const successCount = uploadResults.filter(r => r.success).length;

            res.json({
                success: true,
                message: `Upload completed: ${successCount} successful, ${uploadResults.length - successCount} failed`,
                results: uploadResults
            });

        } finally {
            connection.release();
        }

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Upload failed: ' + error.message,
            results: []
        });
    }
});



/* ===================================
   DELETE IMAGE ROUTE - POST /api/delete
   =================================== */

/* Route handler to delete image from database and server */
router.post('/delete', async (req, res) => {
    try {
        /* Get image ID from request body */
        const imageId = req.body.id;

        /* Validate that image ID was provided */
        if (!imageId || imageId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image ID'
            });
        }

        /* Get connection from pool */
        const connection = await pool.getConnection();

        try {
            /* Prepare query to get image path before deletion */
            const selectQuery = 'SELECT image_path FROM image_gallery WHERE id = ?';

            /* Execute query to fetch image path */
            const [rows] = await connection.execute(selectQuery, [imageId]);

            /* Check if image record exists */
            if (rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Image not found'
                });
            }

            /* Get image path from database record */
            const imagePath = rows[0].image_path;

            /* Construct full file path on server */
            const fullPath = `./${imagePath}`;

            /* Delete image file from server if it exists */
            if (fs.existsSync(fullPath)) {
                fs.unlinkSync(fullPath);
            }

            /* Prepare query to delete image record from database */
            const deleteQuery = 'DELETE FROM image_gallery WHERE id = ?';

            /* Execute delete query */
            await connection.execute(deleteQuery, [imageId]);

            /* Send success response */
            res.json({
                success: true,
                message: 'Image deleted successfully'
            });

        } finally {
            /* Release connection back to pool */
            connection.release();
        }

    } catch (error) {
        /* Log error for debugging */
        console.error('Delete error:', error);

        /* Send error response */
        res.status(500).json({
            success: false,
            message: 'Failed to delete image: ' + error.message
        });
    }
});

/* ===================================
   AUTHENTICATION ROUTES
   =================================== */

/* Route to signup a new user */
router.post('/auth/signup', async (req, res) => {
    try {
        const { fullName, username, email, password, confirmPassword } = req.body;

        if (!fullName || !username || !email || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Passwords do not match'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters'
            });
        }

        if (username.length < 3) {
            return res.status(400).json({
                success: false,
                message: 'Username must be at least 3 characters'
            });
        }

        const connection = await pool.getConnection();
        try {
            const checkQuery = 'SELECT id FROM users WHERE username = ? OR email = ?';
            const [existing] = await connection.execute(checkQuery, [username, email]);

            if (existing.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Username or email already exists'
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const insertQuery = `
                INSERT INTO users (full_name, username, email, password, role)
                VALUES (?, ?, ?, ?, 'user')
            `;
            await connection.execute(insertQuery, [fullName, username, email, hashedPassword]);

            return res.status(201).json({
                success: true,
                message: 'Account created successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during signup'
        });
    }
});

/* Route to login a user */
router.post('/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const query = 'SELECT id, full_name, username, email, role, password FROM users WHERE username = ?';
            const [users] = await connection.execute(query, [username]);

            if (users.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid username or password'
                });
            }

            const user = users[0];
            const isBcryptHash = /^\$2[aby]\$/.test(user.password);
            let passwordMatches;

            if (isBcryptHash) {
                passwordMatches = await bcrypt.compare(password, user.password);
            } else {
                /* Legacy plaintext account (seeded before bcrypt was added) - verify directly, then upgrade in place */
                passwordMatches = password === user.password;
                if (passwordMatches) {
                    const upgradedHash = await bcrypt.hash(password, 10);
                    await connection.execute('UPDATE users SET password = ? WHERE id = ?', [upgradedHash, user.id]);
                }
            }

            if (!passwordMatches) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid username or password'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Login successful',
                user: {
                    id: user.id,
                    name: user.full_name,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
});

/* ===================================
   ADMIN ROUTES
   =================================== */

/* Route to get all users */
/* Checks whether the given username belongs to a role='admin' user. NOTE: this trusts a
   client-supplied username with no session/token behind it, matching this app's existing
   auth model everywhere else - it stops casual/accidental access, not a determined attacker. */
async function isRequesterAdmin(connection, requesterUsername) {
    if (!requesterUsername) return false;
    const [rows] = await connection.execute('SELECT role FROM users WHERE username = ?', [requesterUsername]);
    return rows.length > 0 && rows[0].role === 'admin';
}

router.get('/users/all', async (req, res) => {
    try {
        const { requesterUsername } = req.query;

        const connection = await pool.getConnection();
        try {
            if (!(await isRequesterAdmin(connection, requesterUsername))) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required',
                    users: []
                });
            }

            const query = `
                SELECT id, full_name, username, email, role, created_at
                FROM users
                ORDER BY created_at DESC
            `;
            const [users] = await connection.execute(query);

            res.json({
                success: true,
                message: 'Users fetched successfully',
                users: users
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Users fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users: ' + error.message,
            users: []
        });
    }
});

/* Route to get all admins */
router.get('/users/admins', async (req, res) => {
    try {
        const { requesterUsername } = req.query;

        const connection = await pool.getConnection();
        try {
            if (!(await isRequesterAdmin(connection, requesterUsername))) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required',
                    admins: []
                });
            }

            const query = `
                SELECT id, full_name, username, email, created_at
                FROM users
                WHERE role = 'admin'
                ORDER BY created_at DESC
            `;
            const [admins] = await connection.execute(query);

            res.json({
                success: true,
                message: 'Admins fetched successfully',
                admins: admins
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Admins fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch admins: ' + error.message,
            admins: []
        });
    }
});

/* Route to promote user to admin */
router.put('/users/:id/promote', async (req, res) => {
    try {
        const { id } = req.params;
        const { requesterUsername } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            if (!(await isRequesterAdmin(connection, requesterUsername))) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required'
                });
            }

            const query = 'UPDATE users SET role = ? WHERE id = ?';
            await connection.execute(query, ['admin', id]);

            res.json({
                success: true,
                message: 'User promoted to admin successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('User promote error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to promote user: ' + error.message
        });
    }
});

/* Route to get a user's profile */
router.get('/users/:username/profile', async (req, res) => {
    try {
        const { username } = req.params;

        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT full_name, username, email, phone, country, gender,
                       github_url, linkedin_url, twitter_url, instagram_url, bio, skills
                FROM users
                WHERE username = ?
            `;
            const [users] = await connection.execute(query, [username]);

            if (users.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                message: 'Profile fetched successfully',
                profile: users[0]
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch profile: ' + error.message
        });
    }
});

/* Route to update a user's profile (does not allow renaming the login username,
   since projects/achievements/files are all linked by that username string) */
router.put('/users/:username/profile', async (req, res) => {
    try {
        const { username } = req.params;
        const { email, skills } = req.body;

        const connection = await pool.getConnection();
        try {
            const [existing] = await connection.execute('SELECT id FROM users WHERE username = ?', [username]);
            if (existing.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            if (email && email.trim()) {
                const [emailConflict] = await connection.execute(
                    'SELECT id FROM users WHERE email = ? AND username != ?',
                    [email.trim(), username]
                );
                if (emailConflict.length > 0) {
                    return res.status(400).json({
                        success: false,
                        message: 'Email is already in use by another account'
                    });
                }
            }

            /* Only touch columns the caller actually sent, so a partial update (e.g. just
               skills) can't wipe out fields it didn't intend to change. */
            const columnByField = {
                fullName: 'full_name', email: 'email', phone: 'phone', country: 'country',
                gender: 'gender', githubUrl: 'github_url', linkedinUrl: 'linkedin_url',
                twitterUrl: 'twitter_url', instagramUrl: 'instagram_url', bio: 'bio'
            };

            const setClauses = [];
            const values = [];
            for (const [field, column] of Object.entries(columnByField)) {
                if (req.body[field] !== undefined) {
                    setClauses.push(`${column} = ?`);
                    values.push(typeof req.body[field] === 'string' ? req.body[field].trim() || null : req.body[field]);
                }
            }
            if (skills !== undefined) {
                setClauses.push('skills = ?');
                values.push(JSON.stringify(skills));
            }

            if (setClauses.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'No profile fields provided'
                });
            }

            values.push(username);
            await connection.execute(`UPDATE users SET ${setClauses.join(', ')} WHERE username = ?`, values);

            res.json({
                success: true,
                message: 'Profile updated successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update profile: ' + error.message
        });
    }
});

/* Route to change a user's password (requires current password) */
router.put('/users/:username/password', async (req, res) => {
    try {
        const { username } = req.params;
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Current and new password are required'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'New password must be at least 6 characters'
            });
        }

        const connection = await pool.getConnection();
        try {
            const [users] = await connection.execute('SELECT id, password FROM users WHERE username = ?', [username]);
            if (users.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            const user = users[0];
            const isBcryptHash = /^\$2[aby]\$/.test(user.password);
            const currentMatches = isBcryptHash
                ? await bcrypt.compare(currentPassword, user.password)
                : currentPassword === user.password;

            if (!currentMatches) {
                return res.status(401).json({
                    success: false,
                    message: 'Current password is incorrect'
                });
            }

            const newHash = await bcrypt.hash(newPassword, 10);
            await connection.execute('UPDATE users SET password = ? WHERE id = ?', [newHash, user.id]);

            res.json({
                success: true,
                message: 'Password changed successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Password change error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to change password: ' + error.message
        });
    }
});

/* Route to permanently delete a user's account and all their data */
router.delete('/users/:username', async (req, res) => {
    try {
        const { username } = req.params;

        const connection = await pool.getConnection();
        try {
            const [existing] = await connection.execute('SELECT id FROM users WHERE username = ?', [username]);
            if (existing.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            const [userProjects] = await connection.execute('SELECT id FROM projects WHERE username = ?', [username]);
            for (const project of userProjects) {
                const [files] = await connection.execute('SELECT file_path FROM project_files WHERE project_id = ?', [project.id]);
                for (const file of files) {
                    if (fs.existsSync(file.file_path)) {
                        fs.unlinkSync(file.file_path);
                    }
                }
                await connection.execute('DELETE FROM project_files WHERE project_id = ?', [project.id]);
            }
            await connection.execute('DELETE FROM projects WHERE username = ?', [username]);

            const [achievements] = await connection.execute('SELECT image_path FROM achievements WHERE username = ?', [username]);
            for (const achievement of achievements) {
                if (achievement.image_path && fs.existsSync(`.${achievement.image_path}`)) {
                    fs.unlinkSync(`.${achievement.image_path}`);
                }
            }
            await connection.execute('DELETE FROM achievements WHERE username = ?', [username]);

            await connection.execute('DELETE FROM users WHERE username = ?', [username]);

            res.json({
                success: true,
                message: 'Account deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Account delete error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete account: ' + error.message
        });
    }
});

/* ===================================
   ANNOUNCEMENT ROUTES
   =================================== */

/* Route to get all announcements (used by both the admin panel and the user notifications page) */
router.get('/announcements', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT id, title, description, created_by, created_at
                FROM announcements
                ORDER BY created_at DESC
            `;
            const [announcements] = await connection.execute(query);

            res.json({
                success: true,
                message: announcements.length > 0 ? 'Announcements fetched successfully' : 'No announcements found',
                announcements: announcements
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Announcements fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch announcements: ' + error.message,
            announcements: []
        });
    }
});

/* Route to create a new announcement (admin only) */
router.post('/announcements', async (req, res) => {
    try {
        const { title, description, requesterUsername } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Announcement title is required'
            });
        }

        if (!description || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Announcement description is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            if (!(await isRequesterAdmin(connection, requesterUsername))) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required'
                });
            }

            const query = `
                INSERT INTO announcements (title, description, created_by)
                VALUES (?, ?, ?)
            `;
            const result = await connection.execute(query, [
                title.trim(),
                description.trim(),
                requesterUsername
            ]);

            res.json({
                success: true,
                message: 'Announcement posted successfully',
                announcementId: result[0].insertId
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Create announcement error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to post announcement: ' + error.message
        });
    }
});

/* Route to delete an announcement (admin only) */
router.delete('/announcements/:id', async (req, res) => {
    try {
        const announcementId = req.params.id;
        const { requesterUsername } = req.query;

        if (!announcementId || announcementId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid announcement ID'
            });
        }

        const connection = await pool.getConnection();
        try {
            if (!(await isRequesterAdmin(connection, requesterUsername))) {
                return res.status(403).json({
                    success: false,
                    message: 'Admin access required'
                });
            }

            const [announcements] = await connection.execute('SELECT id FROM announcements WHERE id = ?', [announcementId]);
            if (announcements.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Announcement not found'
                });
            }

            await connection.execute('DELETE FROM announcements WHERE id = ?', [announcementId]);

            res.json({
                success: true,
                message: 'Announcement deleted successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('Delete announcement error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete announcement: ' + error.message
        });
    }
});

/* Route to get about page content */
router.get('/about/content', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        try {
            const query = `
                SELECT content FROM about_content LIMIT 1
            `;
            const [rows] = await connection.execute(query);
            
            if (rows.length > 0) {
                const content = JSON.parse(rows[0].content);
                res.json({
                    success: true,
                    message: 'About content fetched successfully',
                    content: content
                });
            } else {
                res.json({
                    success: false,
                    message: 'No about content found',
                    content: null
                });
            }
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('About content fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch about content: ' + error.message,
            content: null
        });
    }
});

/* Route to save about page content */
router.post('/about/content', async (req, res) => {
    try {
        const content = req.body;

        if (!content || Object.keys(content).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Content is required'
            });
        }

        const connection = await pool.getConnection();
        try {
            const contentStr = JSON.stringify(content);
            
            const checkQuery = 'SELECT COUNT(*) as count FROM about_content';
            const [checkRows] = await connection.execute(checkQuery);
            
            if (checkRows[0].count > 0) {
                const updateQuery = 'UPDATE about_content SET content = ?, updated_at = CURRENT_TIMESTAMP';
                await connection.execute(updateQuery, [contentStr]);
            } else {
                const insertQuery = 'INSERT INTO about_content (content) VALUES (?)';
                await connection.execute(insertQuery, [contentStr]);
            }
            
            res.json({
                success: true,
                message: 'About content saved successfully'
            });
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error('About content save error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save about content: ' + error.message
        });
    }
});

/* ===================================
   ERROR HANDLING MIDDLEWARE
   =================================== */

router.use((error, req, res, next) => {
    /* Check if error is from multer */
    if (error instanceof multer.MulterError) {
        /* Handle multer-specific errors */
        return res.status(400).json({
            success: false,
            message: getUploadErrorMessage(error)
        });
    } else if (error) {
        /* Handle other errors */
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    /* Pass control to next middleware if no error */
    next();
});

/* Export router for use in main server file */
export default router;
