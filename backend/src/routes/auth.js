import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
const router = Router();
function valid(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { res.status(400).json({ message: errors.array()[0].msg }); return false; }
  return true;
}
router.post('/register',
  body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  async (req, res, next) => {
    if (!valid(req, res)) return;
    try {
      const [existing] = await pool.execute('SELECT id FROM users WHERE email=?', [req.body.email]);
      if (existing.length) return res.status(409).json({ message: 'Email is already registered' });
      const passwordHash = await bcrypt.hash(req.body.password, 12);
      const [result] = await pool.execute('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)', [req.body.name, req.body.email, passwordHash]);
      await pool.execute('INSERT INTO user_profiles (user_id) VALUES (?)', [result.insertId]);
      const token = jwt.sign({ sub: result.insertId, email: req.body.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
      res.status(201).json({ token, user: { id: result.insertId, name: req.body.name, email: req.body.email } });
    } catch (error) { next(error); }
  });
router.post('/login', body('email').isEmail().normalizeEmail(), body('password').notEmpty(), async (req, res, next) => {
  if (!valid(req, res)) return;
  try {
    const [rows] = await pool.execute('SELECT id,name,email,password_hash FROM users WHERE email=?', [req.body.email]);
    if (!rows.length || !(await bcrypt.compare(req.body.password, rows[0].password_hash))) return res.status(401).json({ message: 'Invalid email or password' });
    const token = jwt.sign({ sub: rows[0].id, email: rows[0].email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, user: { id: rows[0].id, name: rows[0].name, email: rows[0].email } });
  } catch (error) { next(error); }
});
router.get('/me', authenticate, async (req, res, next) => {
  try {
    const [rows] = await pool.execute(`SELECT u.id,u.name,u.email,p.username,p.height_cm,p.current_weight_kg,p.preferred_unit,p.fitness_goal,p.training_experience,p.avatar_url FROM users u LEFT JOIN user_profiles p ON p.user_id=u.id WHERE u.id=?`, [req.user.sub]);
    res.json(rows[0]);
  } catch (error) { next(error); }
});
export default router;
