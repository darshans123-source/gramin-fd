# GRAMIN SMART GP — AI Smart Village Platform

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
