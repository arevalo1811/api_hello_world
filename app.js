import express from 'express';
import cors from 'cors';
import itemsRoutes from './src/routes/items.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.get('/health', (_req, res) => res.json({ ok: true, uptime: process.uptime() }));
app.use('/items', itemsRoutes);



export default app;
