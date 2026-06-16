import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ensure data directory exists
const dataDir = join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = join(dataDir, 'portfolio.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize tables
db.exec(`
  -- Hero section
  CREATE TABLE IF NOT EXISTS hero (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    greeting TEXT DEFAULT 'Available for opportunities',
    headline TEXT DEFAULT 'I Build',
    highlight_text TEXT DEFAULT 'Digital Experiences',
    description TEXT DEFAULT '',
    available INTEGER DEFAULT 1,
    github_url TEXT DEFAULT '#',
    linkedin_url TEXT DEFAULT '#',
    email TEXT DEFAULT '',
    resume_url TEXT DEFAULT '#'
  );

  -- Hero roles for typing animation
  CREATE TABLE IF NOT EXISTS hero_roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  -- About section
  CREATE TABLE IF NOT EXISTS about (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    profile_image TEXT DEFAULT '/images/profile.jpg',
    heading TEXT DEFAULT 'Building the Future,',
    heading_highlight TEXT DEFAULT 'One Line at a Time'
  );

  -- About paragraphs
  CREATE TABLE IF NOT EXISTS about_paragraphs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  -- About stats
  CREATE TABLE IF NOT EXISTS about_stats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    value TEXT NOT NULL,
    label TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  -- Skill categories
  CREATE TABLE IF NOT EXISTS skill_categories (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    icon_name TEXT DEFAULT 'Code',
    color TEXT DEFAULT 'from-blue-400 to-cyan-400',
    bg_color TEXT DEFAULT 'from-blue-500/10 to-cyan-500/10',
    sort_order INTEGER DEFAULT 0
  );

  -- Skills
  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id TEXT NOT NULL,
    name TEXT NOT NULL,
    level INTEGER DEFAULT 50,
    sort_order INTEGER DEFAULT 0,
    FOREIGN KEY (category_id) REFERENCES skill_categories(id) ON DELETE CASCADE
  );

  -- Projects
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    image TEXT DEFAULT '',
    link TEXT DEFAULT '#',
    featured INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0
  );

  -- Project tags
  CREATE TABLE IF NOT EXISTS project_tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    tag TEXT NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  );

  -- Project categories
  CREATE TABLE IF NOT EXISTS project_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    category TEXT NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
  );

  -- Experience items
  CREATE TABLE IF NOT EXISTS experience (
    id TEXT PRIMARY KEY,
    type TEXT CHECK(type IN ('work', 'education', 'achievement')) DEFAULT 'work',
    title TEXT NOT NULL,
    organization TEXT DEFAULT '',
    period TEXT DEFAULT '',
    description TEXT DEFAULT '',
    sort_order INTEGER DEFAULT 0
  );

  -- Experience skills/tags
  CREATE TABLE IF NOT EXISTS experience_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    experience_id TEXT NOT NULL,
    skill TEXT NOT NULL,
    FOREIGN KEY (experience_id) REFERENCES experience(id) ON DELETE CASCADE
  );

  -- Services
  CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    icon_name TEXT DEFAULT 'Code',
    gradient TEXT DEFAULT 'from-blue-500 to-cyan-500',
    bg_gradient TEXT DEFAULT 'from-blue-500/10 to-cyan-500/10',
    sort_order INTEGER DEFAULT 0
  );

  -- Service features
  CREATE TABLE IF NOT EXISTS service_features (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    service_id TEXT NOT NULL,
    feature TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
  );

  -- Contact info
  CREATE TABLE IF NOT EXISTS contact (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    location TEXT DEFAULT ''
  );

  -- Social links
  CREATE TABLE IF NOT EXISTS social_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform TEXT NOT NULL,
    url TEXT DEFAULT '#',
    sort_order INTEGER DEFAULT 0
  );

  -- Messages from contact form
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT DEFAULT '',
    message TEXT DEFAULT '',
    date TEXT NOT NULL,
    read INTEGER DEFAULT 0
  );

  -- Admin settings
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    password_hash TEXT DEFAULT 'admin123'
  );

  -- Theme settings
  CREATE TABLE IF NOT EXISTS theme (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    preset TEXT DEFAULT 'indigo',
    primary_hue INTEGER DEFAULT 239,
    accent_hue INTEGER DEFAULT 199,
    neon_hue INTEGER DEFAULT 187,
    bg_dark TEXT DEFAULT '#030712',
    bg_surface TEXT DEFAULT '#0a0f1e',
    text_gradient_from TEXT DEFAULT '#6366f1',
    text_gradient_via TEXT DEFAULT '#0ea5e9',
    text_gradient_to TEXT DEFAULT '#22d3ee',
    scrollbar_from TEXT DEFAULT '#6366f1',
    scrollbar_to TEXT DEFAULT '#0ea5e9',
    selection_color TEXT DEFAULT 'rgba(99, 102, 241, 0.4)',
    glow_color TEXT DEFAULT 'rgba(99, 102, 241, 0.15)',
    particle_colors TEXT DEFAULT '#6366f1,#0ea5e9,#22d3ee,#a78bfa,#f472b6'
  );
`);

// Helper function to generate IDs
function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

// Initialize with default data if empty
function initializeDefaultData() {
  const heroExists = db.prepare('SELECT COUNT(*) as count FROM hero').get();
  if (heroExists.count === 0) {
    // Insert default hero
    db.prepare(`
      INSERT INTO hero (id, greeting, headline, highlight_text, description, available, github_url, linkedin_url, email, resume_url)
      VALUES (1, 'Available for opportunities', 'I Build', 'Digital Experiences', 
        'Crafting elegant solutions at the intersection of web development, machine learning, and mobile applications. Turning complex problems into seamless digital experiences.',
        1, '#', '#', 'hello@devfolio.com', '#')
    `).run();

    // Default roles
    const roles = ['Full-Stack Web Developer', 'Machine Learning Engineer', 'Data Science Enthusiast', 'Mobile App Developer', 'Problem Solver'];
    const insertRole = db.prepare('INSERT INTO hero_roles (role, sort_order) VALUES (?, ?)');
    roles.forEach((role, i) => insertRole.run(role, i));
  }

  const aboutExists = db.prepare('SELECT COUNT(*) as count FROM about').get();
  if (aboutExists.count === 0) {
    db.prepare(`
      INSERT INTO about (id, profile_image, heading, heading_highlight)
      VALUES (1, '/images/profile.jpg', 'Building the Future,', 'One Line at a Time')
    `).run();

    const paragraphs = [
      "I'm a versatile software developer with a passion for creating impactful digital solutions. My journey spans across full-stack web development, machine learning & data science, and mobile app development.",
      "I thrive on solving complex problems and transforming ideas into elegant, user-centric applications. Whether it's building a scalable web platform, training a neural network, or crafting a seamless mobile experience — I bring dedication, creativity, and technical excellence to every project.",
      "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or diving into the latest research papers in artificial intelligence.",
    ];
    const insertPara = db.prepare('INSERT INTO about_paragraphs (content, sort_order) VALUES (?, ?)');
    paragraphs.forEach((p, i) => insertPara.run(p, i));

    const stats = [
      { value: '50+', label: 'Projects Completed' },
      { value: '3+', label: 'Years Experience' },
      { value: '20+', label: 'Happy Clients' },
      { value: '10+', label: 'Technologies' },
    ];
    const insertStat = db.prepare('INSERT INTO about_stats (value, label, sort_order) VALUES (?, ?, ?)');
    stats.forEach((s, i) => insertStat.run(s.value, s.label, i));
  }

  const skillsExist = db.prepare('SELECT COUNT(*) as count FROM skill_categories').get();
  if (skillsExist.count === 0) {
    const categories = [
      { title: 'Frontend Development', iconName: 'Globe', color: 'from-blue-400 to-cyan-400', bgColor: 'from-blue-500/10 to-cyan-500/10', skills: [{ name: 'React / Next.js', level: 95 }, { name: 'TypeScript', level: 90 }, { name: 'Tailwind CSS', level: 95 }, { name: 'HTML5 / CSS3', level: 95 }, { name: 'Vue.js', level: 75 }] },
      { title: 'Backend Development', iconName: 'Database', color: 'from-green-400 to-emerald-400', bgColor: 'from-green-500/10 to-emerald-500/10', skills: [{ name: 'Node.js / Express', level: 90 }, { name: 'Python / Django', level: 85 }, { name: 'PostgreSQL / MongoDB', level: 85 }, { name: 'REST APIs / GraphQL', level: 88 }, { name: 'Docker / DevOps', level: 75 }] },
      { title: 'Machine Learning', iconName: 'Brain', color: 'from-purple-400 to-violet-400', bgColor: 'from-purple-500/10 to-violet-500/10', skills: [{ name: 'TensorFlow / Keras', level: 85 }, { name: 'PyTorch', level: 80 }, { name: 'Scikit-Learn', level: 90 }, { name: 'NLP / Computer Vision', level: 80 }, { name: 'Deep Learning', level: 82 }] },
      { title: 'Data Science', iconName: 'Cloud', color: 'from-orange-400 to-amber-400', bgColor: 'from-orange-500/10 to-amber-500/10', skills: [{ name: 'Pandas / NumPy', level: 92 }, { name: 'Data Visualization', level: 88 }, { name: 'Statistical Analysis', level: 85 }, { name: 'SQL / Big Data', level: 82 }, { name: 'Feature Engineering', level: 80 }] },
      { title: 'Mobile Development', iconName: 'Smartphone', color: 'from-pink-400 to-rose-400', bgColor: 'from-pink-500/10 to-rose-500/10', skills: [{ name: 'React Native', level: 88 }, { name: 'Flutter / Dart', level: 80 }, { name: 'iOS / Swift', level: 70 }, { name: 'Android / Kotlin', level: 72 }, { name: 'App Store Deploy', level: 85 }] },
      { title: 'Tools & Others', iconName: 'Wrench', color: 'from-teal-400 to-cyan-400', bgColor: 'from-teal-500/10 to-cyan-500/10', skills: [{ name: 'Git / GitHub', level: 95 }, { name: 'CI/CD Pipelines', level: 80 }, { name: 'AWS / GCP', level: 78 }, { name: 'Figma / Design', level: 75 }, { name: 'Agile / Scrum', level: 85 }] },
    ];

    const insertCat = db.prepare('INSERT INTO skill_categories (id, title, icon_name, color, bg_color, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
    const insertSkill = db.prepare('INSERT INTO skills (category_id, name, level, sort_order) VALUES (?, ?, ?, ?)');
    
    categories.forEach((cat, ci) => {
      const catId = generateId();
      insertCat.run(catId, cat.title, cat.iconName, cat.color, cat.bgColor, ci);
      cat.skills.forEach((skill, si) => insertSkill.run(catId, skill.name, skill.level, si));
    });
  }

  const projectsExist = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  if (projectsExist.count === 0) {
    const projects = [
      { title: 'E-Commerce Platform', description: 'A full-stack e-commerce platform with real-time inventory management, payment integration, and an admin dashboard built with React, Node.js, and PostgreSQL.', image: 'https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'], category: ['Web'], link: '#', featured: true },
      { title: 'AI Image Classifier', description: 'Deep learning model for real-time image classification using CNNs. Achieves 97%+ accuracy on custom datasets with a web-based interface for inference.', image: 'https://images.pexels.com/photos/17483870/pexels-photo-17483870.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['Python', 'TensorFlow', 'CNN', 'Flask'], category: ['ML/AI'], link: '#', featured: true },
      { title: 'Fitness Tracker App', description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with social features and real-time sync.', image: 'https://images.pexels.com/photos/969462/pexels-photo-969462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['React Native', 'Firebase', 'Redux', 'Charts'], category: ['Mobile'], link: '#', featured: true },
      { title: 'NLP Sentiment Analyzer', description: 'Real-time sentiment analysis tool for social media data using transformer models. Processes thousands of texts per second with 94% accuracy.', image: 'https://images.pexels.com/photos/17483873/pexels-photo-17483873.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['Python', 'BERT', 'NLP', 'FastAPI'], category: ['ML/AI', 'Data Science'], link: '#', featured: false },
      { title: 'Project Management Dashboard', description: 'Collaborative project management tool with Kanban boards, real-time updates, team analytics, and automated workflow management.', image: 'https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['Next.js', 'TypeScript', 'Prisma', 'WebSocket'], category: ['Web'], link: '#', featured: false },
      { title: 'Sales Prediction Engine', description: 'Data science pipeline for predicting sales trends using ensemble methods. Includes automated EDA, feature engineering, and interactive dashboards.', image: 'https://images.pexels.com/photos/17484970/pexels-photo-17484970.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200', tags: ['Python', 'Scikit-Learn', 'Pandas', 'Plotly'], category: ['Data Science', 'ML/AI'], link: '#', featured: false },
    ];

    const insertProj = db.prepare('INSERT INTO projects (id, title, description, image, link, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const insertTag = db.prepare('INSERT INTO project_tags (project_id, tag) VALUES (?, ?)');
    const insertCat = db.prepare('INSERT INTO project_categories (project_id, category) VALUES (?, ?)');

    projects.forEach((p, i) => {
      const projId = generateId();
      insertProj.run(projId, p.title, p.description, p.image, p.link, p.featured ? 1 : 0, i);
      p.tags.forEach(t => insertTag.run(projId, t));
      p.category.forEach(c => insertCat.run(projId, c));
    });
  }

  const expExists = db.prepare('SELECT COUNT(*) as count FROM experience').get();
  if (expExists.count === 0) {
    const experiences = [
      { type: 'work', title: 'Full Stack Developer', organization: 'Tech Solutions Inc.', period: '2023 - Present', description: 'Leading development of enterprise web applications. Architecting scalable microservices and mentoring junior developers. Implemented CI/CD pipelines reducing deployment time by 60%.', skills: ['React', 'Node.js', 'AWS', 'Docker'] },
      { type: 'work', title: 'ML Engineer', organization: 'DataTech Labs', period: '2022 - 2023', description: 'Developed and deployed machine learning models for predictive analytics. Built data pipelines processing 10M+ records daily. Improved model accuracy by 25% through feature engineering.', skills: ['Python', 'TensorFlow', 'Spark', 'MLflow'] },
      { type: 'education', title: 'B.Tech in Computer Science', organization: 'University of Technology', period: '2019 - 2023', description: 'Graduated with distinction. Specialized in Machine Learning and Software Engineering. Published research paper on NLP-based sentiment analysis.', skills: ['Data Structures', 'ML', 'Software Engineering'] },
      { type: 'work', title: 'Mobile App Developer (Freelance)', organization: 'Self-Employed', period: '2021 - 2022', description: 'Developed 10+ mobile applications for clients across various industries. Specialized in React Native and Flutter. Achieved 4.8+ average app store rating.', skills: ['React Native', 'Flutter', 'Firebase'] },
      { type: 'achievement', title: 'Hackathon Winner', organization: 'National Coding Championship', period: '2022', description: 'Won first place among 500+ teams. Built an AI-powered healthcare assistant in 48 hours. Project was selected for incubation.', skills: ['AI', 'Healthcare', 'Innovation'] },
    ];

    const insertExp = db.prepare('INSERT INTO experience (id, type, title, organization, period, description, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const insertSkill = db.prepare('INSERT INTO experience_skills (experience_id, skill) VALUES (?, ?)');

    experiences.forEach((e, i) => {
      const expId = generateId();
      insertExp.run(expId, e.type, e.title, e.organization, e.period, e.description, i);
      e.skills.forEach(s => insertSkill.run(expId, s));
    });
  }

  const servicesExist = db.prepare('SELECT COUNT(*) as count FROM services').get();
  if (servicesExist.count === 0) {
    const services = [
      { title: 'Web Development', description: 'Custom websites and web applications built with modern frameworks. From landing pages to complex SaaS platforms.', iconName: 'Globe', features: ['React / Next.js', 'Full-Stack Solutions', 'E-Commerce', 'API Development'], gradient: 'from-blue-500 to-cyan-500', bgGradient: 'from-blue-500/10 to-cyan-500/10' },
      { title: 'AI & ML Solutions', description: 'Intelligent systems powered by machine learning. From predictive models to computer vision and NLP.', iconName: 'Brain', features: ['Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Model Deployment'], gradient: 'from-purple-500 to-violet-500', bgGradient: 'from-purple-500/10 to-violet-500/10' },
      { title: 'Mobile Apps', description: 'Cross-platform mobile applications with native performance. Beautiful UI/UX that users love.', iconName: 'Smartphone', features: ['React Native', 'Flutter', 'iOS & Android', 'App Store Launch'], gradient: 'from-pink-500 to-rose-500', bgGradient: 'from-pink-500/10 to-rose-500/10' },
      { title: 'Data Analytics', description: 'Transform raw data into actionable insights. Custom dashboards, reports, and data pipelines.', iconName: 'BarChart3', features: ['Data Visualization', 'Statistical Analysis', 'ETL Pipelines', 'BI Dashboards'], gradient: 'from-orange-500 to-amber-500', bgGradient: 'from-orange-500/10 to-amber-500/10' },
      { title: 'Cloud & DevOps', description: 'Scalable cloud infrastructure and automated deployment pipelines for reliable applications.', iconName: 'Cloud', features: ['AWS / GCP', 'Docker & K8s', 'CI/CD', 'Monitoring'], gradient: 'from-teal-500 to-emerald-500', bgGradient: 'from-teal-500/10 to-emerald-500/10' },
      { title: 'Consulting', description: 'Technical consulting and architecture reviews. Help teams make the right technology decisions.', iconName: 'Shield', features: ['Tech Strategy', 'Code Reviews', 'Architecture', 'Team Training'], gradient: 'from-indigo-500 to-blue-500', bgGradient: 'from-indigo-500/10 to-blue-500/10' },
    ];

    const insertSvc = db.prepare('INSERT INTO services (id, title, description, icon_name, gradient, bg_gradient, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const insertFeat = db.prepare('INSERT INTO service_features (service_id, feature, sort_order) VALUES (?, ?, ?)');

    services.forEach((s, i) => {
      const svcId = generateId();
      insertSvc.run(svcId, s.title, s.description, s.iconName, s.gradient, s.bgGradient, i);
      s.features.forEach((f, fi) => insertFeat.run(svcId, f, fi));
    });
  }

  const contactExists = db.prepare('SELECT COUNT(*) as count FROM contact').get();
  if (contactExists.count === 0) {
    db.prepare(`INSERT INTO contact (id, email, phone, location) VALUES (1, 'hello@devfolio.com', '+1 (555) 123-4567', 'San Francisco, CA')`).run();

    const socials = [
      { platform: 'GitHub', url: '#' },
      { platform: 'LinkedIn', url: '#' },
      { platform: 'Twitter', url: '#' },
      { platform: 'Dribbble', url: '#' },
    ];
    const insertSocial = db.prepare('INSERT INTO social_links (platform, url, sort_order) VALUES (?, ?, ?)');
    socials.forEach((s, i) => insertSocial.run(s.platform, s.url, i));
  }

  const adminExists = db.prepare('SELECT COUNT(*) as count FROM admin').get();
  if (adminExists.count === 0) {
    db.prepare(`INSERT INTO admin (id, password_hash) VALUES (1, 'admin123')`).run();
  }

  const themeExists = db.prepare('SELECT COUNT(*) as count FROM theme').get();
  if (themeExists.count === 0) {
    db.prepare(`INSERT INTO theme (id) VALUES (1)`).run();
  }
}

initializeDefaultData();

export { db, generateId };
