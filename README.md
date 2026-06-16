# Developer Portfolio with Admin Panel

A modern, dynamic portfolio website with a full-featured admin panel and SQLite database for persistent data storage.

## Features

### Portfolio
- 🎨 Modern dark theme with glassmorphism design
- ✨ Interactive particle background
- 📱 Fully responsive design
- 🚀 Smooth animations with Framer Motion
- 🔄 Dynamic typing animation
- 📊 Six skill categories with progress bars
- 💼 Project showcase with category filtering
- 📅 Experience timeline
- 📧 Contact form with message storage

### Admin Panel
- 🔐 Password-protected access (default: `admin123`)
- 📝 Edit all portfolio sections
- 📂 Full CRUD for projects, skills, experience, services
- 💬 Inbox for contact form messages
- 🎛️ Live preview changes
- 💾 SQLite database for persistent storage

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Build Frontend
```bash
npm run build
```

### 3. Start Server
```bash
node server/index.js
```

The portfolio will be available at:
- **Portfolio**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/#/admin

## Project Structure

```
├── server/
│   ├── index.js          # Express server
│   ├── db.js             # SQLite database setup
│   └── routes/
│       └── api.js        # REST API endpoints
├── src/
│   ├── admin/            # Admin panel components
│   │   ├── AdminPanel.tsx
│   │   ├── AdminLogin.tsx
│   │   ├── AdminLayout.tsx
│   │   └── pages/        # Admin pages
│   ├── components/       # Portfolio components
│   ├── store/
│   │   └── portfolioStore.ts  # API client & data store
│   └── App.tsx           # Main application
├── data/
│   └── portfolio.db      # SQLite database (auto-created)
└── public/
    └── images/           # Static assets
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/portfolio | Get all portfolio data |
| GET/PUT | /api/hero | Hero section |
| GET/PUT | /api/about | About section |
| GET/PUT | /api/skills | Skills |
| GET/PUT | /api/projects | Projects |
| GET/PUT | /api/experience | Experience |
| GET/PUT | /api/services | Services |
| GET/PUT | /api/contact | Contact info |
| GET/POST/PUT/DELETE | /api/messages | Messages |
| POST | /api/auth/login | Admin login |
| POST | /api/auth/change-password | Change password |

## Deployment

### Option 1: Node.js Server
Deploy to any Node.js hosting (Railway, Render, DigitalOcean, etc.)

```bash
# Production start
NODE_ENV=production node server/index.js
```

### Option 2: Docker (coming soon)
```bash
docker build -t portfolio .
docker run -p 3000:3000 -v ./data:/app/data portfolio
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3000 | Server port |

## Changing Admin Password

1. Login to admin panel
2. Go to Settings (coming soon)
3. Or directly update in database:
```sql
UPDATE admin SET password_hash = 'your-new-password' WHERE id = 1;
```

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion
- **Backend**: Express.js
- **Database**: SQLite (better-sqlite3)
- **Icons**: Lucide React

## License

MIT
