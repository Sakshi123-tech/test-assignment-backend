import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/connectDb.js';
import productRouter from './router/product.route.js';
import cartRouter from './router/cart.route.js';

const app = express();

// ✅ Add middleware BEFORE routes
app.use(cors());
app.use(express.json()); // <-- This line is CRITICAL

await connectDB();

app.get('/', (req, res) => res.send("Server is running"));
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
