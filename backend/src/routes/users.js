import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';
import { authenticate } from '../middleware/auth.js';
const router=Router();router.use(authenticate);
router.get('/profile',async(req,res,next)=>{try{const [rows]=await pool.execute(`SELECT u.name,u.email,p.* FROM users u LEFT JOIN user_profiles p ON p.user_id=u.id WHERE u.id=?`,[req.user.sub]);res.json(rows[0]);}catch(e){next(e);}});
router.put('/profile',async(req,res,next)=>{try{
 await pool.execute('UPDATE users SET name=? WHERE id=?',[req.body.name,req.user.sub]);
 await pool.execute(`UPDATE user_profiles SET username=?,height_cm=?,current_weight_kg=?,preferred_unit=?,fitness_goal=?,training_experience=?,avatar_url=? WHERE user_id=?`,
 [req.body.username,req.body.height_cm,req.body.current_weight_kg,req.body.preferred_unit,req.body.fitness_goal,req.body.training_experience,req.body.avatar_url,req.user.sub]);
 if(req.body.password){if(req.body.password.length<8)return res.status(400).json({message:'Password must be at least 8 characters'});await pool.execute('UPDATE users SET password_hash=? WHERE id=?',[await bcrypt.hash(req.body.password,12),req.user.sub]);}
 res.json({message:'Profile updated'});
}catch(e){next(e);}});
export default router;
