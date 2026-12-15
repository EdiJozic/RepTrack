import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import exerciseRoutes from './routes/exercises.js';
import routineRoutes from './routes/routines.js';
import workoutRoutes from './routes/workouts.js';
import progressRoutes from './routes/progress.js';
import {createCrudRouter} from './routes/crud.js';
import {notFound,errorHandler} from './middleware/error.js';
const app=express();
app.use(cors({
  origin: [
    'https://repstrack.netlify.app',
    'http://localhost:5173'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/api/auth',authRoutes);
app.use('/api/users',userRoutes);
app.use('/api/exercises',exerciseRoutes);
app.use('/api/routines',routineRoutes);
app.use('/api/workouts',workoutRoutes);
app.use('/api/progress',progressRoutes);
app.use('/api/measurements',createCrudRouter('body_measurements'));
app.use('/api/goals',createCrudRouter('fitness_goals'));
app.use(notFound);app.use(errorHandler);
const port=Number(process.env.PORT||4000);
app.listen(port,()=>console.log(`RepTrack API listening on http://localhost:${port}`));
