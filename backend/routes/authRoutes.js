import express from 'express';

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
