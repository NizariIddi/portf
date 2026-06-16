import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import apiRoutes from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5746;

// Ensure uploads directory exists
const uploadsDir = join(__dirname, '../uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}


// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },

  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop();

    const name = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}.${ext}`;

    cb(null, name);
  },
});


const upload = multer({
  storage,

  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB
  },

  fileFilter: (req, file, cb) => {

    const allowed = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml'
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }

  }
});



// Middleware
app.use(cors());
app.use(express.json());



// Upload image endpoint
app.post(
  '/api/upload',
  upload.single('image'),
  (req, res) => {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }


    const url = `/uploads/${req.file.filename}`;


    res.json({
      success: true,
      url,
      filename: req.file.filename
    });

  }
);



// API routes
app.use('/api', apiRoutes);



// Serve uploaded images
app.use(
  '/uploads',
  express.static(uploadsDir)
);



// Serve React/Vite build
const distPath = join(__dirname, '../dist');

app.use(
  express.static(distPath)
);



// Serve public folder
const publicPath = join(__dirname, '../public');

app.use(
  express.static(publicPath)
);



// ===============================
// SPA FALLBACK (Express 5 FIX)
// ===============================
app.get('/*splat', (req, res) => {

  res.sendFile(
    join(distPath, 'index.html')
  );

});




// Start server
app.listen(PORT, () => {

  console.log(`

╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 Portfolio Server Running!                            ║
║                                                           ║
║   📍 Local:    http://localhost:${PORT}                    ║
║   📍 Admin:    http://localhost:${PORT}/#/admin            ║
║                                                           ║
║   📁 Database: ./data/portfolio.db                        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

  `);

});
