import os
import shutil
import json

ROOT_DIR = "c:/Users/darsh/Downloads/gramin"
FRONTEND_DIR = os.path.join(ROOT_DIR, "frontend")
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")

# Create frontend and backend directories
os.makedirs(FRONTEND_DIR, exist_ok=True)
os.makedirs(BACKEND_DIR, exist_ok=True)

# 1. SETUP FRONTEND FOLDER
# Subdirectories to copy
subdirs_to_copy = ["src", "public", "assets"]
for sd in subdirs_to_copy:
    src_path = os.path.join(ROOT_DIR, sd)
    dest_path = os.path.join(FRONTEND_DIR, sd)
    if os.path.exists(src_path):
        shutil.copytree(src_path, dest_path, dirs_exist_ok=True)
        print(f"Copied {sd} to frontend/{sd}")

# Files to copy to frontend/
frontend_files_to_copy = ["index.html", "vite.config.ts", "tsconfig.json"]
for ff in frontend_files_to_copy:
    src_file = os.path.join(ROOT_DIR, ff)
    dest_file = os.path.join(FRONTEND_DIR, ff)
    if os.path.exists(src_file):
        shutil.copy2(src_file, dest_file)
        print(f"Copied {ff} to frontend/{ff}")

# Create frontend/package.json
frontend_package_json = {
  "name": "gramin-smart-gp-frontend",
  "private": True,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=5173",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.1.14",
    "@vitejs/plugin-react": "^5.0.4",
    "dotenv": "^17.2.3",
    "firebase": "^12.16.0",
    "lucide-react": "^1.25.0",
    "motion": "^12.42.2",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "react-router-dom": "^7.18.1",
    "vite": "^6.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "autoprefixer": "^10.4.21",
    "tailwindcss": "^4.1.14",
    "typescript": "~5.8.2"
  }
}

with open(os.path.join(FRONTEND_DIR, "package.json"), "w", encoding="utf-8") as f:
    json.dump(frontend_package_json, f, indent=2)

# Create frontend/.env
with open(os.path.join(FRONTEND_DIR, ".env"), "w", encoding="utf-8") as f:
    f.write("VITE_API_URL=http://localhost:5000/api\n")

# Create frontend/src/services/api.ts
os.makedirs(os.path.join(FRONTEND_DIR, "src", "services"), exist_ok=True)
api_ts_content = """// API Client for Gramin Smart GP Backend Services

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Request failed with status ${response.status}`);
  }

  return response.json();
}

export const apiService = {
  checkHealth: () => fetchApi<{ status: string }>('/health'),
  getComplaints: () => fetchApi('/complaints'),
  getVillageInfo: () => fetchApi('/village/info'),
  getSchemes: () => fetchApi('/village/schemes'),
  getAnnouncements: () => fetchApi('/village/announcements'),
};
"""
with open(os.path.join(FRONTEND_DIR, "src", "services", "api.ts"), "w", encoding="utf-8") as f:
    f.write(api_ts_content)

print("Frontend setup complete!")

# 2. SETUP BACKEND FOLDER
backend_subdirs = ["src", "controllers", "routes", "middleware", "models", "services", "config", "uploads", "utils"]
for bsd in backend_subdirs:
    os.makedirs(os.path.join(BACKEND_DIR, bsd), exist_ok=True)

# Create backend/package.json
backend_package_json = {
  "name": "gramin-smart-gp-backend",
  "version": "1.0.0",
  "private": True,
  "type": "module",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.9.0",
    "multer": "^1.4.5-lts.1"
  }
}

with open(os.path.join(BACKEND_DIR, "package.json"), "w", encoding="utf-8") as f:
    json.dump(backend_package_json, f, indent=2)

# Create backend/.env
backend_env_content = """PORT=5000
MONGODB_URI=mongodb://localhost:27017/gramin_smart_gp
JWT_SECRET=gramin_smart_gp_secret_key_2026
CLIENT_URL=http://localhost:5173
"""
with open(os.path.join(BACKEND_DIR, ".env"), "w", encoding="utf-8") as f:
    f.write(backend_env_content)

# Create backend/config/db.js
db_js_content = """import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/gramin_smart_gp';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(connStr);
      console.log('✅ MongoDB Connected successfully.');
    }
  } catch (error) {
    console.log('⚠️ MongoDB Connection Note (Running in mock fallback mode):', error.message);
  }
};
"""
with open(os.path.join(BACKEND_DIR, "config", "db.js"), "w", encoding="utf-8") as f:
    f.write(db_js_content)

# Create backend/routes/authRoutes.js
auth_routes_content = """import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password, role } = req.body;
  res.json({
    success: true,
    message: 'Authentication successful',
    token: 'mock-jwt-token-gramin-smart-gp',
    user: {
      id: 'usr-101',
      name: 'Darshan',
      email: email || 'darshan@gramin.smartgp.in',
      role: role || 'citizen'
    }
  });
});

router.post('/register', (req, res) => {
  const { name, email, role } = req.body;
  res.json({
    success: true,
    message: 'User registered successfully',
    user: { id: `usr-${Date.now()}`, name, email, role }
  });
});

export default router;
"""
with open(os.path.join(BACKEND_DIR, "routes", "authRoutes.js"), "w", encoding="utf-8") as f:
    f.write(auth_routes_content)

# Create backend/routes/complaintRoutes.js
complaint_routes_content = """import express from 'express';

const router = express.Router();

const MOCK_COMPLAINTS = [
  {
    id: "KA-2026-8812",
    title: "Street Light Failure on Main Road",
    category: "Street Lights",
    status: "In Progress",
    citizenName: "Darshan",
    date: "2026-08-01",
    location: { village: "Kasaba", gramPanchayat: "Kasaba GP", district: "Tumakuru" }
  },
  {
    id: "KA-2026-8813",
    title: "Drinking Water Pipeline Leakage",
    category: "Water Supply",
    status: "Resolved",
    citizenName: "Anitha Kumar",
    date: "2026-07-28",
    location: { village: "Kasaba", gramPanchayat: "Kasaba GP", district: "Tumakuru" }
  }
];

router.get('/', (req, res) => {
  res.json({ success: true, count: MOCK_COMPLAINTS.length, complaints: MOCK_COMPLAINTS });
});

router.post('/', (req, res) => {
  const newComplaint = {
    id: `KA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    ...req.body,
    status: 'Submitted',
    date: new Date().toISOString().split('T')[0]
  };
  res.status(201).json({ success: true, message: 'Complaint filed successfully', complaint: newComplaint });
});

export default router;
"""
with open(os.path.join(BACKEND_DIR, "routes", "complaintRoutes.js"), "w", encoding="utf-8") as f:
    f.write(complaint_routes_content)

# Create backend/routes/villageRoutes.js
village_routes_content = """import express from 'express';

const router = express.Router();

router.get('/info', (req, res) => {
  res.json({
    success: true,
    village: {
      name: "Kasaba",
      gramPanchayat: "Kasaba GP",
      taluk: "Gubbi",
      district: "Tumakuru",
      pincode: "572216",
      population: 4850,
      activeComplaints: 8,
      resolvedWork: 142
    }
  });
});

router.get('/schemes', (req, res) => {
  res.json({
    success: true,
    schemes: [
      { id: 'sch-1', title: 'Jal Jeevan Mission Clean Water Supply', category: 'Water' },
      { id: 'sch-2', title: 'Smart Village Solar Lighting Scheme', category: 'Energy' }
    ]
  });
});

export default router;
"""
with open(os.path.join(BACKEND_DIR, "routes", "villageRoutes.js"), "w", encoding="utf-8") as f:
    f.write(village_routes_content)

# Create backend/app.js
app_js_content = """import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import villageRoutes from './routes/villageRoutes.js';

dotenv.config();

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:5174'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
      callback(null, true);
    } else {
      callback(null, true);
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/village', villageRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Gramin Smart GP Backend API',
    timestamp: new Date().toISOString()
  });
});

export default app;
"""
with open(os.path.join(BACKEND_DIR, "app.js"), "w", encoding="utf-8") as f:
    f.write(app_js_content)

# Create backend/server.js
server_js_content = """import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

// Attempt database connection
connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Gramin Smart GP Backend Server running on port ${PORT}`);
  console.log(`🌐 Health check endpoint: http://localhost:${PORT}/api/health`);
});
"""
with open(os.path.join(BACKEND_DIR, "server.js"), "w", encoding="utf-8") as f:
    f.write(server_js_content)

print("Backend setup complete!")

# 3. ROOT FILES
# Create root README.md
readme_content = """# GRAMIN SMART GP — AI Smart Village Platform

Full-Stack Smart Village & Rural Digital Governance Platform developed by **Darshan**.

## 📁 Project Architecture

```
📁 gramin-smart-gp/
├── 📁 frontend/          # React + Vite + Tailwind CSS Frontend App
│   ├── 📁 src/           # React Components, Pages, Context, Logos
│   ├── 📁 public/        # Public Logo Assets & Icons
│   ├── package.json      # Frontend Dependencies & Scripts
│   └── .env              # VITE_API_URL=http://localhost:5000/api
│
├── 📁 backend/           # Express.js + Node.js API Server
│   ├── 📁 config/        # Database & Environment Config
│   ├── 📁 routes/        # Auth, Complaints, Village API Routes
│   ├── 📁 uploads/       # Media & Document Uploads Directory
│   ├── app.js            # Express App Middleware & CORS Setup
│   ├── server.js         # Backend Entry Point
│   ├── package.json      # Backend Dependencies & Scripts
│   └── .env              # PORT=5000, MONGODB_URI, JWT_SECRET
│
└── README.md
```

## 🚀 Getting Started

### Running Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Running Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on: `http://localhost:5000`
API Health check: `http://localhost:5000/api/health`

## 👨‍💻 Author & Credits
Developed by **Darshan**
"""
with open(os.path.join(ROOT_DIR, "README.md"), "w", encoding="utf-8") as f:
    f.write(readme_content)

# Create root .gitignore
gitignore_content = """# Dependencies
node_modules/
.pnpm-store/

# Production builds
dist/
build/

# Environment files
.env
.env.local

# Operating System
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*

# Python & Temporary
__pycache__/
*.pyc
temp_render.html
"""
with open(os.path.join(ROOT_DIR, ".gitignore"), "w", encoding="utf-8") as f:
    f.write(gitignore_content)

# Create frontend/.gitignore and backend/.gitignore
with open(os.path.join(FRONTEND_DIR, ".gitignore"), "w", encoding="utf-8") as f:
    f.write("node_modules/\ndist/\n.env\n")

with open(os.path.join(BACKEND_DIR, ".gitignore"), "w", encoding="utf-8") as f:
    f.write("node_modules/\n.env\nuploads/*\n!uploads/.gitkeep\n")

# Create uploads/.gitkeep
with open(os.path.join(BACKEND_DIR, "uploads", ".gitkeep"), "w", encoding="utf-8") as f:
    f.write("")

print("All restructuring scripts executed successfully!")
