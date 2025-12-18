import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import xss from 'xss-clean';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log('DB Connected'))
  .catch(err=>console.error(err));

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(xss());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use('/api/auth', authRoutes);

app.listen(5000, () => console.log('Server running on 5000'));
