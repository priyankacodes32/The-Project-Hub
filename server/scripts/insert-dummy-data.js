import pool from '../config.js';

async function insertDummyData() {
    try {
        const connection = await pool.getConnection();

        try {
            // Insert dummy projects
            const dummyProjects = [
                {
                    project_title: 'E-Commerce Platform',
                    project_definition: 'A full-stack e-commerce solution with modern UI',
                    project_description: 'Built a comprehensive e-commerce platform using React, Node.js, and MySQL. Features include user authentication, product catalog, shopping cart, payment integration, and order management.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5FLU1NSBQTEFURk9STTwvdGV4dD4KPC9zdmc+',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/ecommerce-platform',
                    category: 'Web Development',
                    is_group_project: 0,
                    project_role: null,
                    project_learnings: 'Learned advanced React patterns, payment gateway integration, and database optimization techniques.',
                    start_date: '2024-01-15',
                    end_date: '2024-03-20',
                    is_tech_project: 1,
                    design_technologies: 'Figma',
                    frontend_technologies: 'React, Redux, CSS3',
                    backend_technologies: 'Node.js, Express, MySQL',
                    highlights: JSON.stringify(['Payment integration', 'Responsive design', 'Real-time inventory']),
                    challenges: JSON.stringify(['Complex state management', 'Security implementation']),
                    username: 'demo'
                },
                {
                    project_title: 'Task Management App',
                    project_definition: 'A collaborative task management application',
                    project_description: 'Developed a task management application with real-time collaboration features. Users can create projects, assign tasks, set deadlines, and track progress with team members.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5UQVNLIE1BTkFHRU1FTlQ8L3RleHQ+Cjwvc3ZnPg==',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/task-manager',
                    category: 'Web Development',
                    is_group_project: 1,
                    project_role: 'Frontend Developer',
                    project_learnings: 'Mastered WebSocket implementation for real-time features and learned agile development practices.',
                    start_date: '2024-02-01',
                    end_date: '2024-04-15',
                    is_tech_project: 1,
                    design_technologies: 'Adobe XD',
                    frontend_technologies: 'Vue.js, Socket.io',
                    backend_technologies: 'Python, Django, PostgreSQL',
                    highlights: JSON.stringify(['Real-time collaboration', 'Drag-and-drop interface', 'Team notifications']),
                    challenges: JSON.stringify(['Real-time synchronization', 'Complex UI interactions']),
                    username: 'demo'
                },
                {
                    project_title: 'Weather Analytics Dashboard',
                    project_definition: 'Data visualization dashboard for weather analysis',
                    project_description: 'Created an interactive dashboard that visualizes weather data from multiple APIs. Features include historical analysis, forecasting, and data export capabilities.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5XRUFUSEVSIEFORUxZVElDUzwvdGV4dD4KPC9zdmc+',
                    status: 'On progress',
                    github_url: 'https://github.com/demo/weather-dashboard',
                    category: 'Data Science',
                    is_group_project: 0,
                    project_role: null,
                    project_learnings: 'Gained expertise in data visualization libraries and API integration patterns.',
                    start_date: '2024-03-10',
                    end_date: null,
                    is_tech_project: 1,
                    design_technologies: 'Chart.js, D3.js',
                    frontend_technologies: 'React, TypeScript',
                    backend_technologies: 'Node.js, MongoDB',
                    highlights: JSON.stringify(['Interactive charts', 'Multiple data sources', 'Export functionality']),
                    challenges: JSON.stringify(['API rate limiting', 'Data consistency']),
                    username: 'demo'
                },
                {
                    project_title: 'Mobile Fitness Tracker',
                    project_definition: 'Cross-platform mobile app for fitness tracking',
                    project_description: 'Developed a comprehensive fitness tracking mobile application using React Native. Includes workout logging, progress tracking, and social features.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5GSVRORVNTIFRSQUNLRVI8L3RleHQ+Cjwvc3ZnPg==',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/fitness-tracker',
                    category: 'Mobile App',
                    is_group_project: 0,
                    project_role: null,
                    project_learnings: 'Learned mobile development best practices and cross-platform deployment strategies.',
                    start_date: '2023-11-01',
                    end_date: '2024-01-30',
                    is_tech_project: 1,
                    design_technologies: 'Sketch',
                    frontend_technologies: 'React Native, Expo',
                    backend_technologies: 'Firebase',
                    highlights: JSON.stringify(['Offline functionality', 'Social features', 'Progress analytics']),
                    challenges: JSON.stringify(['Device compatibility', 'Battery optimization']),
                    username: 'demo'
                },
                {
                    project_title: 'AI Chatbot Assistant',
                    project_definition: 'Intelligent chatbot with natural language processing',
                    project_description: 'Built an AI-powered chatbot that can handle customer inquiries, provide recommendations, and learn from interactions using machine learning algorithms.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5BSSBDSEFURk9UPC90ZXh0Pgo8L3N2Zz4=',
                    status: 'On progress',
                    github_url: 'https://github.com/demo/ai-chatbot',
                    category: 'AI/ML',
                    is_group_project: 1,
                    project_role: 'ML Engineer',
                    project_learnings: 'Deepened understanding of NLP algorithms and conversational AI design patterns.',
                    start_date: '2024-04-01',
                    end_date: null,
                    is_tech_project: 1,
                    design_technologies: null,
                    frontend_technologies: 'React, Web Speech API',
                    backend_technologies: 'Python, TensorFlow, Flask',
                    highlights: JSON.stringify(['Natural language understanding', 'Context awareness', 'Multi-language support']),
                    challenges: JSON.stringify(['Training data quality', 'Response accuracy']),
                    username: 'demo'
                },
                {
                    project_title: 'Portfolio Website',
                    project_definition: 'Personal portfolio showcasing creative work',
                    project_description: 'Designed and developed a modern portfolio website with smooth animations, responsive design, and integrated CMS for easy content management.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5QT1JURk9MSU8L3RleHQ+Cjwvc3ZnPg==',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/portfolio',
                    category: 'UI/UX Design',
                    is_group_project: 0,
                    project_role: null,
                    project_learnings: 'Mastered modern CSS animations and improved design-to-development workflow.',
                    start_date: '2023-09-15',
                    end_date: '2023-10-30',
                    is_tech_project: 1,
                    design_technologies: 'Figma, Adobe Illustrator',
                    frontend_technologies: 'HTML5, CSS3, JavaScript',
                    backend_technologies: 'Node.js, Contentful CMS',
                    highlights: JSON.stringify(['Smooth animations', 'Responsive design', 'CMS integration']),
                    challenges: JSON.stringify(['Cross-browser compatibility', 'Performance optimization']),
                    username: 'demo'
                },
                {
                    project_title: 'Blockchain Voting System',
                    project_definition: 'Secure and transparent voting platform using blockchain',
                    project_description: 'Implemented a blockchain-based voting system ensuring transparency, security, and immutability of votes. Features cryptographic verification and decentralized consensus.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5CTE9DS0NIQUlOIFZPVElORzwvdGV4dD4KPC9zdmc+',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/blockchain-voting',
                    category: 'Other',
                    is_group_project: 1,
                    project_role: 'Blockchain Developer',
                    project_learnings: 'Gained expertise in blockchain technology, smart contracts, and cryptographic security principles.',
                    start_date: '2023-08-01',
                    end_date: '2023-12-15',
                    is_tech_project: 1,
                    design_technologies: null,
                    frontend_technologies: 'React, Web3.js',
                    backend_technologies: 'Solidity, Ethereum, Node.js',
                    highlights: JSON.stringify(['Cryptographic security', 'Transparent audit trail', 'Decentralized consensus']),
                    challenges: JSON.stringify(['Scalability issues', 'Gas optimization']),
                    username: 'demo'
                },
                {
                    project_title: 'IoT Home Automation',
                    project_definition: 'Smart home automation system with IoT devices',
                    project_description: 'Developed a comprehensive IoT home automation system controlling lights, temperature, security cameras, and appliances through a mobile app and voice commands.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5JT1QgSE9NRSBBVVRPTUFUSU9OjwvdGV4dD4KPC9zdmc+',
                    status: 'On progress',
                    github_url: 'https://github.com/demo/iot-home',
                    category: 'Other',
                    is_group_project: 0,
                    project_role: null,
                    project_learnings: 'Learned IoT protocols, embedded systems programming, and cloud integration for connected devices.',
                    start_date: '2024-05-01',
                    end_date: null,
                    is_tech_project: 1,
                    design_technologies: null,
                    frontend_technologies: 'React Native',
                    backend_technologies: 'Raspberry Pi, MQTT, AWS IoT',
                    highlights: JSON.stringify(['Voice control integration', 'Energy monitoring', 'Remote access']),
                    challenges: JSON.stringify(['Device connectivity', 'Security concerns']),
                    username: 'demo'
                },
                {
                    project_title: 'Social Media Analytics Tool',
                    project_definition: 'Comprehensive analytics platform for social media management',
                    project_description: 'Built a powerful analytics tool that aggregates data from multiple social media platforms, providing insights on engagement, reach, and audience demographics.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5TT0NJQUwgQU5BTFlUSUNTPC90ZXh0Pgo8L3N2Zz4=',
                    status: 'Completed',
                    github_url: 'https://github.com/demo/social-analytics',
                    category: 'Data Science',
                    is_group_project: 1,
                    project_role: 'Data Analyst',
                    project_learnings: 'Mastered data aggregation techniques and developed skills in creating meaningful visualizations from complex datasets.',
                    start_date: '2023-06-01',
                    end_date: '2023-09-30',
                    is_tech_project: 1,
                    design_technologies: 'Tableau, Power BI',
                    frontend_technologies: 'D3.js, Chart.js',
                    backend_technologies: 'Python, Pandas, PostgreSQL',
                    highlights: JSON.stringify(['Multi-platform integration', 'Real-time dashboards', 'Predictive analytics']),
                    challenges: JSON.stringify(['API rate limits', 'Data privacy compliance']),
                    username: 'demo'
                },
                {
                    project_title: 'AR Museum Guide',
                    project_definition: 'Augmented reality application for museum navigation',
                    project_description: 'Created an AR-powered museum guide that provides interactive information about exhibits, historical context, and multimedia content through mobile devices.',
                    cover_image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjNkI5QkQxIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIj5BUiBNVVNFVU0gR1VJREU8L3RleHQ+Cjwvc3ZnPg==',
                    status: 'On progress',
                    github_url: 'https://github.com/demo/ar-museum',
                    category: 'Mobile App',
                    is_group_project: 1,
                    project_role: 'AR Developer',
                    project_learnings: 'Explored AR development frameworks and learned about computer vision algorithms for object recognition.',
                    start_date: '2024-06-01',
                    end_date: null,
                    is_tech_project: 1,
                    design_technologies: 'Unity 3D',
                    frontend_technologies: 'ARKit, ARCore',
                    backend_technologies: 'Node.js, MongoDB',
                    highlights: JSON.stringify(['Object recognition', 'Interactive content', 'Offline functionality']),
                    challenges: JSON.stringify(['AR accuracy', 'Device compatibility']),
                    username: 'demo'
                }
            ];

            // Insert projects
            for (const project of dummyProjects) {
                const insertQuery = `
                    INSERT INTO projects (
                        project_title, project_definition, project_description, cover_image, status,
                        github_url, category, is_group_project, project_role, project_learnings,
                        start_date, end_date, is_tech_project, design_technologies, frontend_technologies,
                        backend_technologies, highlights, challenges, username
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `;

                const values = [
                    project.project_title, project.project_definition, project.project_description,
                    project.cover_image, project.status, project.github_url, project.category,
                    project.is_group_project, project.project_role, project.project_learnings,
                    project.start_date, project.end_date, project.is_tech_project,
                    project.design_technologies, project.frontend_technologies, project.backend_technologies,
                    project.highlights, project.challenges, project.username
                ];

                await connection.execute(insertQuery, values);
            }

            console.log('✓ 10 dummy projects inserted successfully');

            // Insert dummy achievements
            const dummyAchievements = [
                {
                    title: 'AWS Certified Cloud Practitioner',
                    description: 'Successfully completed AWS Cloud Practitioner certification, demonstrating foundational knowledge of AWS Cloud concepts, services, and terminology.',
                    image_path: '/uploads/aws-academy-graduate-cloud-foundations-training-bad-1763719976127.png',
                    category: 'Certification',
                    date_achieved: '2024-03-15',
                    username: 'demo'
                },
                {
                    title: 'Hackathon Winner - FinTech Category',
                    description: 'Led a team to victory in the annual TechCrunch Hackathon, developing an innovative financial technology solution that won first place in the FinTech category.',
                    image_path: '/uploads/AI-and-ML-banner-with-head-1763721062260.webp',
                    category: 'Competition',
                    date_achieved: '2024-02-28',
                    username: 'demo'
                },
                {
                    title: 'Published Research Paper on Machine Learning',
                    description: 'Co-authored and published a research paper on advanced machine learning algorithms in the Journal of Artificial Intelligence Research.',
                    image_path: '/uploads/Screenshot 2025-11-22 092910-1763784149442.png',
                    category: 'Publication',
                    date_achieved: '2024-01-20',
                    username: 'demo'
                },
                {
                    title: 'TEDx Speaker - Future of Technology',
                    description: 'Delivered a TEDx talk on "The Future of Technology in Healthcare" to an audience of 500+ attendees, discussing emerging trends and innovations.',
                    image_path: '/uploads/WhatsApp Image 2025-10-17 at 8.33.24 PM-1763755690677.jpeg',
                    category: 'Speaking',
                    date_achieved: '2023-12-10',
                    username: 'demo'
                },
                {
                    title: 'Google Developer Expert - Web Technologies',
                    description: 'Recognized as a Google Developer Expert for Web Technologies, acknowledging expertise and contributions to the web development community.',
                    image_path: '/uploads/iPhone 13 mini - 4-1763783079985.png',
                    category: 'Award',
                    date_achieved: '2023-11-05',
                    username: 'demo'
                },
                {
                    title: 'Open Source Contributor of the Year',
                    description: 'Awarded Open Source Contributor of the Year by GitHub for significant contributions to popular open-source projects and community engagement.',
                    image_path: '/uploads/IMG_7920-1763727977287.jpg',
                    category: 'Award',
                    date_achieved: '2023-10-15',
                    username: 'demo'
                },
                {
                    title: 'Completed 100+ Projects Milestone',
                    description: 'Reached the significant milestone of completing over 100 software development projects, showcasing dedication and expertise in the field.',
                    image_path: '/uploads/aws-academy-graduate-cloud-foundations-training-bad-1763720051794.png',
                    category: 'Milestone',
                    date_achieved: '2023-09-30',
                    username: 'demo'
                },
                {
                    title: 'Microsoft MVP - Developer Technologies',
                    description: 'Awarded Microsoft Most Valuable Professional status in Developer Technologies for outstanding community contributions and technical expertise.',
                    image_path: '/uploads/AI-and-ML-banner-with-head-1763763970133.webp',
                    category: 'Award',
                    date_achieved: '2023-08-20',
                    username: 'demo'
                },
                {
                    title: 'Startup Founder - Successful Exit',
                    description: 'Founded a tech startup that was successfully acquired, leading a team of 15 and managing all aspects from development to business operations.',
                    image_path: '/uploads/aws-academy-graduate-cloud-foundations-training-bad-1763721627283.png',
                    category: 'Milestone',
                    date_achieved: '2023-07-12',
                    username: 'demo'
                },
                {
                    title: 'Completed Advanced React Certification',
                    description: 'Earned advanced certification in React development from Meta (Facebook), demonstrating mastery of advanced React concepts and best practices.',
                    image_path: '/uploads/aws-academy-graduate-cloud-foundations-training-bad-1763783058986.png',
                    category: 'Certification',
                    date_achieved: '2023-06-25',
                    username: 'demo'
                }
            ];

            // Insert achievements
            for (const achievement of dummyAchievements) {
                const insertQuery = `
                    INSERT INTO achievements (
                        title, description, image_path, category, date_achieved, username
                    ) VALUES (?, ?, ?, ?, ?, ?)
                `;

                const values = [
                    achievement.title, achievement.description, achievement.image_path,
                    achievement.category, achievement.date_achieved, achievement.username
                ];

                await connection.execute(insertQuery, values);
            }

            console.log('✓ 10 dummy achievements inserted successfully');

            connection.release();
            console.log('\n✓ All dummy data inserted successfully!');
            process.exit(0);

        } catch (error) {
            console.error('Error inserting dummy data:', error.message);
            connection.release();
            process.exit(1);
        }
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

insertDummyData();