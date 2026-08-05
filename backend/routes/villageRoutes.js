import express from 'express';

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
