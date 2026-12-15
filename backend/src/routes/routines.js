import { Router } from 'express';
import { pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
const router=Router();router.use(authenticate);
router.get('/',async(req,res,next)=>{try{const [rows]=await pool.execute(`SELECT r.*,COUNT(re.id) exercise_count FROM workout_routines r LEFT JOIN routine_exercises re ON re.routine_id=r.id WHERE r.user_id=? GROUP BY r.id ORDER BY r.updated_at DESC`,[req.user.sub]);res.json(rows);}catch(e){next(e);}});
router.post('/',async(req,res,next)=>{const c=await pool.getConnection();try{await c.beginTransaction();const [r]=await c.execute('INSERT INTO workout_routines (user_id,name,description) VALUES (?,?,?)',[req.user.sub,req.body.name,req.body.description||null]);for(let i=0;i<(req.body.exercises||[]).length;i++){const e=req.body.exercises[i];await c.execute('INSERT INTO routine_exercises (routine_id,exercise_id,position,target_sets,target_reps) VALUES (?,?,?,?,?)',[r.insertId,e.exercise_id||null,i,e.target_sets||3,e.target_reps||10]);}await c.commit();res.status(201).json({id:r.insertId});}catch(e){await c.rollback();next(e);}finally{c.release();}});
router.put('/:id',async(req,res,next)=>{try{const [r]=await pool.execute('UPDATE workout_routines SET name=?,description=? WHERE id=? AND user_id=?',[req.body.name,req.body.description,req.params.id,req.user.sub]);if(!r.affectedRows)return res.status(404).json({message:'Routine not found'});res.json({message:'Routine updated'});}catch(e){next(e);}});
router.delete('/:id',async(req,res,next)=>{try{const [r]=await pool.execute('DELETE FROM workout_routines WHERE id=? AND user_id=?',[req.params.id,req.user.sub]);if(!r.affectedRows)return res.status(404).json({message:'Routine not found'});res.status(204).end();}catch(e){next(e);}});
export default router;
