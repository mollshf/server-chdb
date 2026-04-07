import { Router } from 'express';
import { Area } from '../models/area.js';

export const areasRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/areas
areasRouter.get('/:diagramId/areas', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const items = await Area.find({ diagramId }).lean();
        res.json(
            items.map((a) => strip(a as unknown as Record<string, unknown>))
        );
    } catch (err) {
        next(err);
    }
});

// GET /api/diagrams/:diagramId/areas/:id
areasRouter.get('/:diagramId/areas/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        const item = await Area.findOne({ id, diagramId }).lean();
        if (!item) {
            res.status(404).json({ error: 'Area not found' });
            return;
        }
        res.json(strip(item as unknown as Record<string, unknown>));
    } catch (err) {
        next(err);
    }
});

// POST /api/diagrams/:diagramId/areas
areasRouter.post('/:diagramId/areas', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Area.create({ ...req.body, diagramId });
        res.status(201).json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// PATCH /api/diagrams/:diagramId/areas/:id
areasRouter.patch('/:diagramId/areas/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        await Area.updateOne({ id }, { $set: req.body });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/areas/:id
areasRouter.delete('/:diagramId/areas/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        await Area.deleteOne({ id, diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/areas  (bulk)
areasRouter.delete('/:diagramId/areas', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Area.deleteMany({ diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});
