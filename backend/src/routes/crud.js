import { Router } from 'express';
import { pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
export function createCrudRouter(table) {
  const router = Router();
  router.use(authenticate);
  router.get('/', async (req, res, next) => {
    try { const [rows] = await pool.execute(`SELECT * FROM ${table} WHERE user_id=? ORDER BY id DESC`, [req.user.sub]); res.json(rows); }
    catch (error) { next(error); }
  });
  router.post('/', async (req, res, next) => {
    try {
      const entries = Object.entries(req.body).filter(([key]) => key !== 'id' && key !== 'user_id');
      const keys = ['user_id', ...entries.map(([key]) => key)];
      const values = [req.user.sub, ...entries.map(([, value]) => value)];
      const [result] = await pool.execute(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`, values);
      const [rows] = await pool.execute(`SELECT * FROM ${table} WHERE id=? AND user_id=?`, [result.insertId, req.user.sub]);
      res.status(201).json(rows[0]);
    } catch (error) { next(error); }
  });
  router.put('/:id', async (req, res, next) => {
    try {
      const entries = Object.entries(req.body).filter(([key]) => key !== 'id' && key !== 'user_id');
      await pool.execute(`UPDATE ${table} SET ${entries.map(([key]) => `${key}=?`).join(',')} WHERE id=? AND user_id=?`, [...entries.map(([, value]) => value), req.params.id, req.user.sub]);
      const [rows] = await pool.execute(`SELECT * FROM ${table} WHERE id=? AND user_id=?`, [req.params.id, req.user.sub]);
      if (!rows.length) return res.status(404).json({ message: 'Resource not found' });
      res.json(rows[0]);
    } catch (error) { next(error); }
  });
  router.delete('/:id', async (req, res, next) => {
    try {
      const [result] = await pool.execute(`DELETE FROM ${table} WHERE id=? AND user_id=?`, [req.params.id, req.user.sub]);
      if (!result.affectedRows) return res.status(404).json({ message: 'Resource not found' });
      res.status(204).end();
    } catch (error) { next(error); }
  });
  return router;
}
