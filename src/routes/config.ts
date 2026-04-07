import { Router } from 'express';
import { Config } from '../models/config.js';

export const configRouter = Router();

configRouter.get('/', async (req, res, next) => {
    try {
        const userId = req.auth!.userId;
        let config = await Config.findOne({ userId }).lean();
        if (!config) {
            config = await Config.create({ userId, defaultDiagramId: '' });
        }
        res.json({
            defaultDiagramId: config.defaultDiagramId,
            exportActions: config.exportActions,
        });
    } catch (err) {
        next(err);
    }
});

configRouter.patch('/', async (req, res, next) => {
    try {
        const userId = req.auth!.userId;
        const update = req.body;
        await Config.updateOne({ userId }, { $set: update }, { upsert: true });
        const config = await Config.findOne({ userId }).lean();
        res.json({
            defaultDiagramId: config?.defaultDiagramId,
            exportActions: config?.exportActions,
        });
    } catch (err) {
        next(err);
    }
});
