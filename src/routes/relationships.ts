import { Router } from 'express';
import { Relationship } from '../models/relationship.js';

export const relationshipsRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/relationships
relationshipsRouter.get(
    '/:diagramId/relationships',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            const items = await Relationship.find({ diagramId })
                .sort({ name: 1 })
                .lean();
            res.json(
                items.map((r) =>
                    strip(r as unknown as Record<string, unknown>)
                )
            );
        } catch (err) {
            next(err);
        }
    }
);

// GET /api/diagrams/:diagramId/relationships/:id
relationshipsRouter.get(
    '/:diagramId/relationships/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            const item = await Relationship.findOne({
                id,
                diagramId,
            }).lean();
            if (!item) {
                res.status(404).json({ error: 'Relationship not found' });
                return;
            }
            res.json(strip(item as unknown as Record<string, unknown>));
        } catch (err) {
            next(err);
        }
    }
);

// POST /api/diagrams/:diagramId/relationships
relationshipsRouter.post(
    '/:diagramId/relationships',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await Relationship.create({ ...req.body, diagramId });
            res.status(201).json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// PATCH /api/diagrams/:diagramId/relationships/:id
relationshipsRouter.patch(
    '/:diagramId/relationships/:id',
    async (req, res, next) => {
        try {
            const { id } = req.params;
            await Relationship.updateOne({ id }, { $set: req.body });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/relationships/:id
relationshipsRouter.delete(
    '/:diagramId/relationships/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            await Relationship.deleteOne({ id, diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/relationships  (bulk)
relationshipsRouter.delete(
    '/:diagramId/relationships',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await Relationship.deleteMany({ diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);
