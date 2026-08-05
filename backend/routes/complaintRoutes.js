import express from 'express';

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
