import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';

import portfolioRoutes from './routes/portfolioRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json()); // Allow passing JSON data

app.get('/', (req, res) => {
  res.send('API is running....');
});

// Routes
app.use('/api/users', userRoutes);
app.use('/api/portfolio', portfolioRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
