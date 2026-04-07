import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { errorHandler } from './middleware/error-handler.js';
import { requireAuth } from './middleware/auth.js';
import { authRouter } from './routes/auth.js';
import { configRouter } from './routes/config.js';
import { diagramsRouter } from './routes/diagrams.js';
import { tablesRouter } from './routes/tables.js';
import { relationshipsRouter } from './routes/relationships.js';
import { dependenciesRouter } from './routes/dependencies.js';
import { areasRouter } from './routes/areas.js';
import { notesRouter } from './routes/notes.js';
import { customTypesRouter } from './routes/custom-types.js';
import { diagramFiltersRouter } from './routes/diagram-filters.js';

const PORT = parseInt(process.env.PORT ?? '3001', 10);
const MONGODB_URI =
    process.env.MONGODB_URI ?? 'mongodb://localhost:27017/chartdb';

const app = express();

app.use(
    cors({
        origin: (_origin, callback) => callback(null, true),
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        preflightContinue: false,
        optionsSuccessStatus: 204,
    })
);
app.use(express.json({ limit: '50mb' }));

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);

app.use('/api/config', requireAuth, configRouter);
app.use('/api/diagrams', requireAuth, diagramsRouter);
app.use('/api/diagrams', requireAuth, tablesRouter);
app.use('/api/diagrams', requireAuth, relationshipsRouter);
app.use('/api/diagrams', requireAuth, dependenciesRouter);
app.use('/api/diagrams', requireAuth, areasRouter);
app.use('/api/diagrams', requireAuth, notesRouter);
app.use('/api/diagrams', requireAuth, customTypesRouter);
app.use('/api/diagram-filters', requireAuth, diagramFiltersRouter);

app.use(errorHandler);

async function start() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log(`Connected to MongoDB at ${MONGODB_URI}`);

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`ChartDB API server running on http://0.0.0.0:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

start();
