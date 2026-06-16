import { Router } from 'express';
import { db, generateId } from '../db.js';

const router = Router();

// ============== AUTH ==============
router.post('/auth/login', (req, res) => {
  const { password } = req.body;
  const admin = db.prepare('SELECT password_hash FROM admin WHERE id = 1').get();
  if (admin && admin.password_hash === password) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, error: 'Invalid password' });
  }
});

router.post('/auth/change-password', (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = db.prepare('SELECT password_hash FROM admin WHERE id = 1').get();
  if (admin && admin.password_hash === currentPassword) {
    db.prepare('UPDATE admin SET password_hash = ? WHERE id = 1').run(newPassword);
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, error: 'Invalid current password' });
  }
});

// ============== HERO ==============
router.get('/hero', (req, res) => {
  const hero = db.prepare('SELECT * FROM hero WHERE id = 1').get();
  const roles = db.prepare('SELECT role FROM hero_roles ORDER BY sort_order').all().map(r => r.role);
  res.json({
    greeting: hero?.greeting || '',
    headline: hero?.headline || '',
    highlightText: hero?.highlight_text || '',
    description: hero?.description || '',
    available: hero?.available === 1,
    githubUrl: hero?.github_url || '#',
    linkedinUrl: hero?.linkedin_url || '#',
    email: hero?.email || '',
    resumeUrl: hero?.resume_url || '#',
    roles,
  });
});

router.put('/hero', (req, res) => {
  const { greeting, headline, highlightText, description, available, githubUrl, linkedinUrl, email, resumeUrl, roles } = req.body;
  
  db.prepare(`
    UPDATE hero SET greeting = ?, headline = ?, highlight_text = ?, description = ?, 
    available = ?, github_url = ?, linkedin_url = ?, email = ?, resume_url = ? WHERE id = 1
  `).run(greeting, headline, highlightText, description, available ? 1 : 0, githubUrl, linkedinUrl, email, resumeUrl);
  
  db.prepare('DELETE FROM hero_roles').run();
  const insertRole = db.prepare('INSERT INTO hero_roles (role, sort_order) VALUES (?, ?)');
  roles.forEach((role, i) => insertRole.run(role, i));
  
  res.json({ success: true });
});

// ============== ABOUT ==============
router.get('/about', (req, res) => {
  const about = db.prepare('SELECT * FROM about WHERE id = 1').get();
  const paragraphs = db.prepare('SELECT content FROM about_paragraphs ORDER BY sort_order').all().map(p => p.content);
  const stats = db.prepare('SELECT value, label FROM about_stats ORDER BY sort_order').all();
  
  res.json({
    profileImage: about?.profile_image || '',
    heading: about?.heading || '',
    headingHighlight: about?.heading_highlight || '',
    paragraphs,
    stats,
  });
});

router.put('/about', (req, res) => {
  const { profileImage, heading, headingHighlight, paragraphs, stats } = req.body;
  
  db.prepare('UPDATE about SET profile_image = ?, heading = ?, heading_highlight = ? WHERE id = 1')
    .run(profileImage, heading, headingHighlight);
  
  db.prepare('DELETE FROM about_paragraphs').run();
  const insertPara = db.prepare('INSERT INTO about_paragraphs (content, sort_order) VALUES (?, ?)');
  paragraphs.forEach((p, i) => insertPara.run(p, i));
  
  db.prepare('DELETE FROM about_stats').run();
  const insertStat = db.prepare('INSERT INTO about_stats (value, label, sort_order) VALUES (?, ?, ?)');
  stats.forEach((s, i) => insertStat.run(s.value, s.label, i));
  
  res.json({ success: true });
});

// ============== SKILLS ==============
router.get('/skills', (req, res) => {
  const categories = db.prepare('SELECT * FROM skill_categories ORDER BY sort_order').all();
  const result = categories.map(cat => ({
    id: cat.id,
    title: cat.title,
    iconName: cat.icon_name,
    color: cat.color,
    bgColor: cat.bg_color,
    skills: db.prepare('SELECT name, level FROM skills WHERE category_id = ? ORDER BY sort_order').all(cat.id),
  }));
  res.json(result);
});

router.put('/skills', (req, res) => {
  const categories = req.body;
  
  // Get existing category IDs
  const existingIds = db.prepare('SELECT id FROM skill_categories').all().map(c => c.id);
  const newIds = categories.map(c => c.id);
  
  // Delete removed categories
  const toDelete = existingIds.filter(id => !newIds.includes(id));
  toDelete.forEach(id => {
    db.prepare('DELETE FROM skills WHERE category_id = ?').run(id);
    db.prepare('DELETE FROM skill_categories WHERE id = ?').run(id);
  });
  
  // Upsert categories
  const upsertCat = db.prepare(`
    INSERT INTO skill_categories (id, title, icon_name, color, bg_color, sort_order) 
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET title = ?, icon_name = ?, color = ?, bg_color = ?, sort_order = ?
  `);
  const insertSkill = db.prepare('INSERT INTO skills (category_id, name, level, sort_order) VALUES (?, ?, ?, ?)');
  
  categories.forEach((cat, ci) => {
    upsertCat.run(cat.id, cat.title, cat.iconName, cat.color, cat.bgColor, ci, cat.title, cat.iconName, cat.color, cat.bgColor, ci);
    db.prepare('DELETE FROM skills WHERE category_id = ?').run(cat.id);
    cat.skills.forEach((skill, si) => insertSkill.run(cat.id, skill.name, skill.level, si));
  });
  
  res.json({ success: true });
});

// ============== PROJECTS ==============
router.get('/projects', (req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY sort_order').all();
  const result = projects.map(p => ({
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    link: p.link,
    featured: p.featured === 1,
    tags: db.prepare('SELECT tag FROM project_tags WHERE project_id = ?').all(p.id).map(t => t.tag),
    category: db.prepare('SELECT category FROM project_categories WHERE project_id = ?').all(p.id).map(c => c.category),
  }));
  res.json(result);
});

router.put('/projects', (req, res) => {
  const projects = req.body;
  
  const existingIds = db.prepare('SELECT id FROM projects').all().map(p => p.id);
  const newIds = projects.map(p => p.id);
  
  // Delete removed
  existingIds.filter(id => !newIds.includes(id)).forEach(id => {
    db.prepare('DELETE FROM project_tags WHERE project_id = ?').run(id);
    db.prepare('DELETE FROM project_categories WHERE project_id = ?').run(id);
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  });
  
  const upsertProj = db.prepare(`
    INSERT INTO projects (id, title, description, image, link, featured, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET title = ?, description = ?, image = ?, link = ?, featured = ?, sort_order = ?
  `);
  const insertTag = db.prepare('INSERT INTO project_tags (project_id, tag) VALUES (?, ?)');
  const insertCat = db.prepare('INSERT INTO project_categories (project_id, category) VALUES (?, ?)');
  
  projects.forEach((p, i) => {
    upsertProj.run(p.id, p.title, p.description, p.image, p.link, p.featured ? 1 : 0, i, p.title, p.description, p.image, p.link, p.featured ? 1 : 0, i);
    db.prepare('DELETE FROM project_tags WHERE project_id = ?').run(p.id);
    db.prepare('DELETE FROM project_categories WHERE project_id = ?').run(p.id);
    p.tags.forEach(t => insertTag.run(p.id, t));
    p.category.forEach(c => insertCat.run(p.id, c));
  });
  
  res.json({ success: true });
});

// ============== EXPERIENCE ==============
router.get('/experience', (req, res) => {
  const items = db.prepare('SELECT * FROM experience ORDER BY sort_order').all();
  const result = items.map(e => ({
    id: e.id,
    type: e.type,
    title: e.title,
    organization: e.organization,
    period: e.period,
    description: e.description,
    skills: db.prepare('SELECT skill FROM experience_skills WHERE experience_id = ?').all(e.id).map(s => s.skill),
  }));
  res.json(result);
});

router.put('/experience', (req, res) => {
  const items = req.body;
  
  const existingIds = db.prepare('SELECT id FROM experience').all().map(e => e.id);
  const newIds = items.map(e => e.id);
  
  existingIds.filter(id => !newIds.includes(id)).forEach(id => {
    db.prepare('DELETE FROM experience_skills WHERE experience_id = ?').run(id);
    db.prepare('DELETE FROM experience WHERE id = ?').run(id);
  });
  
  const upsertExp = db.prepare(`
    INSERT INTO experience (id, type, title, organization, period, description, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET type = ?, title = ?, organization = ?, period = ?, description = ?, sort_order = ?
  `);
  const insertSkill = db.prepare('INSERT INTO experience_skills (experience_id, skill) VALUES (?, ?)');
  
  items.forEach((e, i) => {
    upsertExp.run(e.id, e.type, e.title, e.organization, e.period, e.description, i, e.type, e.title, e.organization, e.period, e.description, i);
    db.prepare('DELETE FROM experience_skills WHERE experience_id = ?').run(e.id);
    e.skills.forEach(s => insertSkill.run(e.id, s));
  });
  
  res.json({ success: true });
});

// ============== SERVICES ==============
router.get('/services', (req, res) => {
  const services = db.prepare('SELECT * FROM services ORDER BY sort_order').all();
  const result = services.map(s => ({
    id: s.id,
    title: s.title,
    description: s.description,
    iconName: s.icon_name,
    gradient: s.gradient,
    bgGradient: s.bg_gradient,
    features: db.prepare('SELECT feature FROM service_features WHERE service_id = ? ORDER BY sort_order').all(s.id).map(f => f.feature),
  }));
  res.json(result);
});

router.put('/services', (req, res) => {
  const services = req.body;
  
  const existingIds = db.prepare('SELECT id FROM services').all().map(s => s.id);
  const newIds = services.map(s => s.id);
  
  existingIds.filter(id => !newIds.includes(id)).forEach(id => {
    db.prepare('DELETE FROM service_features WHERE service_id = ?').run(id);
    db.prepare('DELETE FROM services WHERE id = ?').run(id);
  });
  
  const upsertSvc = db.prepare(`
    INSERT INTO services (id, title, description, icon_name, gradient, bg_gradient, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET title = ?, description = ?, icon_name = ?, gradient = ?, bg_gradient = ?, sort_order = ?
  `);
  const insertFeat = db.prepare('INSERT INTO service_features (service_id, feature, sort_order) VALUES (?, ?, ?)');
  
  services.forEach((s, i) => {
    upsertSvc.run(s.id, s.title, s.description, s.iconName, s.gradient, s.bgGradient, i, s.title, s.description, s.iconName, s.gradient, s.bgGradient, i);
    db.prepare('DELETE FROM service_features WHERE service_id = ?').run(s.id);
    s.features.forEach((f, fi) => insertFeat.run(s.id, f, fi));
  });
  
  res.json({ success: true });
});

// ============== CONTACT ==============
router.get('/contact', (req, res) => {
  const contact = db.prepare('SELECT * FROM contact WHERE id = 1').get();
  const socialLinks = db.prepare('SELECT platform, url FROM social_links ORDER BY sort_order').all();
  res.json({
    email: contact?.email || '',
    phone: contact?.phone || '',
    location: contact?.location || '',
    socialLinks,
  });
});

router.put('/contact', (req, res) => {
  const { email, phone, location, socialLinks } = req.body;
  
  db.prepare('UPDATE contact SET email = ?, phone = ?, location = ? WHERE id = 1').run(email, phone, location);
  
  db.prepare('DELETE FROM social_links').run();
  const insertLink = db.prepare('INSERT INTO social_links (platform, url, sort_order) VALUES (?, ?, ?)');
  socialLinks.forEach((s, i) => insertLink.run(s.platform, s.url, i));
  
  res.json({ success: true });
});

// ============== THEME ==============
router.get('/theme', (req, res) => {
  const theme = db.prepare('SELECT * FROM theme WHERE id = 1').get();
  res.json({
    preset: theme?.preset || 'indigo',
    primaryHue: theme?.primary_hue ?? 239,
    accentHue: theme?.accent_hue ?? 199,
    neonHue: theme?.neon_hue ?? 187,
    bgDark: theme?.bg_dark || '#030712',
    bgSurface: theme?.bg_surface || '#0a0f1e',
    textGradientFrom: theme?.text_gradient_from || '#6366f1',
    textGradientVia: theme?.text_gradient_via || '#0ea5e9',
    textGradientTo: theme?.text_gradient_to || '#22d3ee',
    scrollbarFrom: theme?.scrollbar_from || '#6366f1',
    scrollbarTo: theme?.scrollbar_to || '#0ea5e9',
    selectionColor: theme?.selection_color || 'rgba(99, 102, 241, 0.4)',
    glowColor: theme?.glow_color || 'rgba(99, 102, 241, 0.15)',
    particleColors: (theme?.particle_colors || '#6366f1,#0ea5e9,#22d3ee,#a78bfa,#f472b6').split(','),
  });
});

router.put('/theme', (req, res) => {
  const t = req.body;
  db.prepare(`
    UPDATE theme SET preset = ?, primary_hue = ?, accent_hue = ?, neon_hue = ?,
    bg_dark = ?, bg_surface = ?,
    text_gradient_from = ?, text_gradient_via = ?, text_gradient_to = ?,
    scrollbar_from = ?, scrollbar_to = ?,
    selection_color = ?, glow_color = ?,
    particle_colors = ?
    WHERE id = 1
  `).run(
    t.preset, t.primaryHue, t.accentHue, t.neonHue,
    t.bgDark, t.bgSurface,
    t.textGradientFrom, t.textGradientVia, t.textGradientTo,
    t.scrollbarFrom, t.scrollbarTo,
    t.selectionColor, t.glowColor,
    (t.particleColors || []).join(',')
  );
  res.json({ success: true });
});

// ============== MESSAGES ==============
router.get('/messages', (req, res) => {
  const messages = db.prepare('SELECT * FROM messages ORDER BY date DESC').all();
  const result = messages.map(m => ({
    id: m.id,
    name: m.name,
    email: m.email,
    subject: m.subject,
    message: m.message,
    date: m.date,
    read: m.read === 1,
  }));
  res.json(result);
});

router.post('/messages', (req, res) => {
  const { name, email, subject, message } = req.body;
  const id = generateId();
  const date = new Date().toISOString();
  
  db.prepare('INSERT INTO messages (id, name, email, subject, message, date, read) VALUES (?, ?, ?, ?, ?, ?, 0)')
    .run(id, name, email, subject, message, date);
  
  res.json({ success: true, id });
});

router.put('/messages', (req, res) => {
  const messages = req.body;
  
  const existingIds = db.prepare('SELECT id FROM messages').all().map(m => m.id);
  const newIds = messages.map(m => m.id);
  
  // Delete removed messages
  existingIds.filter(id => !newIds.includes(id)).forEach(id => {
    db.prepare('DELETE FROM messages WHERE id = ?').run(id);
  });
  
  // Update existing messages (mainly read status)
  const updateMsg = db.prepare('UPDATE messages SET read = ? WHERE id = ?');
  messages.forEach(m => updateMsg.run(m.read ? 1 : 0, m.id));
  
  res.json({ success: true });
});

router.delete('/messages/:id', (req, res) => {
  db.prepare('DELETE FROM messages WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// ============== ALL DATA (for initial load) ==============
router.get('/portfolio', (req, res) => {
  // Hero
  const hero = db.prepare('SELECT * FROM hero WHERE id = 1').get();
  const heroRoles = db.prepare('SELECT role FROM hero_roles ORDER BY sort_order').all().map(r => r.role);
  
  // About
  const about = db.prepare('SELECT * FROM about WHERE id = 1').get();
  const paragraphs = db.prepare('SELECT content FROM about_paragraphs ORDER BY sort_order').all().map(p => p.content);
  const stats = db.prepare('SELECT value, label FROM about_stats ORDER BY sort_order').all();
  
  // Skills
  const categories = db.prepare('SELECT * FROM skill_categories ORDER BY sort_order').all();
  const skills = categories.map(cat => ({
    id: cat.id,
    title: cat.title,
    iconName: cat.icon_name,
    color: cat.color,
    bgColor: cat.bg_color,
    skills: db.prepare('SELECT name, level FROM skills WHERE category_id = ? ORDER BY sort_order').all(cat.id),
  }));
  
  // Projects
  const projectRows = db.prepare('SELECT * FROM projects ORDER BY sort_order').all();
  const projects = projectRows.map(p => ({
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    link: p.link,
    featured: p.featured === 1,
    tags: db.prepare('SELECT tag FROM project_tags WHERE project_id = ?').all(p.id).map(t => t.tag),
    category: db.prepare('SELECT category FROM project_categories WHERE project_id = ?').all(p.id).map(c => c.category),
  }));
  
  // Experience
  const expRows = db.prepare('SELECT * FROM experience ORDER BY sort_order').all();
  const experience = expRows.map(e => ({
    id: e.id,
    type: e.type,
    title: e.title,
    organization: e.organization,
    period: e.period,
    description: e.description,
    skills: db.prepare('SELECT skill FROM experience_skills WHERE experience_id = ?').all(e.id).map(s => s.skill),
  }));
  
  // Services
  const serviceRows = db.prepare('SELECT * FROM services ORDER BY sort_order').all();
  const services = serviceRows.map(s => ({
    id: s.id,
    title: s.title,
    description: s.description,
    iconName: s.icon_name,
    gradient: s.gradient,
    bgGradient: s.bg_gradient,
    features: db.prepare('SELECT feature FROM service_features WHERE service_id = ? ORDER BY sort_order').all(s.id).map(f => f.feature),
  }));
  
  // Contact
  const contact = db.prepare('SELECT * FROM contact WHERE id = 1').get();
  const socialLinks = db.prepare('SELECT platform, url FROM social_links ORDER BY sort_order').all();
  
  // Messages
  const msgRows = db.prepare('SELECT * FROM messages ORDER BY date DESC').all();
  const messages = msgRows.map(m => ({
    id: m.id,
    name: m.name,
    email: m.email,
    subject: m.subject,
    message: m.message,
    date: m.date,
    read: m.read === 1,
  }));
  
  res.json({
    hero: {
      greeting: hero?.greeting || '',
      headline: hero?.headline || '',
      highlightText: hero?.highlight_text || '',
      description: hero?.description || '',
      available: hero?.available === 1,
      githubUrl: hero?.github_url || '#',
      linkedinUrl: hero?.linkedin_url || '#',
      email: hero?.email || '',
      resumeUrl: hero?.resume_url || '#',
      roles: heroRoles,
    },
    about: {
      profileImage: about?.profile_image || '',
      heading: about?.heading || '',
      headingHighlight: about?.heading_highlight || '',
      paragraphs,
      stats,
    },
    skills,
    projects,
    experience,
    services,
    contact: {
      email: contact?.email || '',
      phone: contact?.phone || '',
      location: contact?.location || '',
      socialLinks,
    },
    messages,
    theme: (() => {
      const t = db.prepare('SELECT * FROM theme WHERE id = 1').get();
      return {
        preset: t?.preset || 'indigo',
        primaryHue: t?.primary_hue ?? 239,
        accentHue: t?.accent_hue ?? 199,
        neonHue: t?.neon_hue ?? 187,
        bgDark: t?.bg_dark || '#030712',
        bgSurface: t?.bg_surface || '#0a0f1e',
        textGradientFrom: t?.text_gradient_from || '#6366f1',
        textGradientVia: t?.text_gradient_via || '#0ea5e9',
        textGradientTo: t?.text_gradient_to || '#22d3ee',
        scrollbarFrom: t?.scrollbar_from || '#6366f1',
        scrollbarTo: t?.scrollbar_to || '#0ea5e9',
        selectionColor: t?.selection_color || 'rgba(99, 102, 241, 0.4)',
        glowColor: t?.glow_color || 'rgba(99, 102, 241, 0.15)',
        particleColors: (t?.particle_colors || '#6366f1,#0ea5e9,#22d3ee,#a78bfa,#f472b6').split(','),
      };
    })(),
  });
});

export default router;
