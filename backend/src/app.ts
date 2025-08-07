import express from 'express';
import taskRouter from './routes/task.routes.js';
import userRouter from './routes/user.routes.js';
import dotenv from 'dotenv';
import trackRouter from './routes/track.routes.js';
import cors from 'cors';

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/v1/user', userRouter)
app.use('/api/v1/task', taskRouter)
app.use('/api/v1/track', trackRouter)

export default app;