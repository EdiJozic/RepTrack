import { Router } from 'express';
import { pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
const router = Router();
router.use(authenticate);
router.get('/', async (req, res, next) => {
  try {
    const { search='', muscle='', equipment='' } = req.query;
    const [rows] = await pool.execute(`SELECT * FROM exercises WHERE (created_by_user_id IS NULL OR created_by_user_id=?)
      AND (?='' OR name LIKE CONCAT('%',?,'%')) AND (?='' OR primary_muscle_group=?)
      AND (?='' OR equipment=?) ORDER BY name`,
      [req.user.sub,search,search,muscle,muscle,equipment,equipment]);
    res.json(rows);
  } catch (error) { next(error); }
});
router.post('/', async (req, res, next) => {
  try {
    const b=req.body;
    if (!b.name?.trim()) return res.status(400).json({message:'Exercise name is required'});
    const [result]=await pool.execute(`INSERT INTO exercises (name,primary_muscle_group,secondary_muscle_groups,equipment,description,instructions,category,created_by_user_id) VALUES (?,?,?,?,?,?,?,?)`,
      [b.name,b.primary_muscle_group||null,b.secondary_muscle_groups||null,b.equipment||null,b.description||null,b.instructions||null,b.category||'Strength',req.user.sub]);
    const [rows]=await pool.execute('SELECT * FROM exercises WHERE id=?',[result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
});
router.put('/:id', async (req,res,next)=>{ try {
  const b=req.body;
  const [result]=await pool.execute(`UPDATE exercises SET name=?,primary_muscle_group=?,secondary_muscle_groups=?,equipment=?,description=?,instructions=?,category=? WHERE id=? AND created_by_user_id=?`,
    [b.name,b.primary_muscle_group,b.secondary_muscle_groups,b.equipment,b.description,b.instructions,b.category,req.params.id,req.user.sub]);
  if(!result.affectedRows)return res.status(404).json({message:'Exercise not found'});
  const [rows]=await pool.execute('SELECT * FROM exercises WHERE id=?',[req.params.id]);res.json(rows[0]);
} catch(error){next(error);}});
router.delete('/:id',async(req,res,next)=>{try{const [result]=await pool.execute('DELETE FROM exercises WHERE id=? AND created_by_user_id=?',[req.params.id,req.user.sub]);if(!result.affectedRows)return res.status(404).json({message:'Exercise not found'});res.status(204).end();}catch(error){next(error);}});
export default router;
