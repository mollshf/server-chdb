import { Router } from 'express';
import { Dependency } from '../models/dependency.js';

export const dependenciesRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/dependencies
dependenciesRouter.get(
    '/:diagramId/dependencies',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            const items = await Dependency.find({ diagramId }).lean();
            res.json(
                items.map((d) =>
                    strip(d as unknown as Record<string, unknown>)
                )
            );
        } catch (err) {
            next(err);
        }
    }
);

// GET /api/diagrams/:diagramId/dependencies/:id
dependenciesRouter.get(
    '/:diagramId/dependencies/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            const item = await Dependency.findOne({ id, diagramId }).lean();
            if (!item) {
                res.status(404).json({ error: 'Dependency not found' });
                return;
            }
            res.json(strip(item as unknown as Record<string, unknown>));
        } catch (err) {
            next(err);
        }
    }
);

// POST /api/diagrams/:diagramId/dependencies
dependenciesRouter.post(
    '/:diagramId/dependencies',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await Dependency.create({ ...req.body, diagramId });
            res.status(201).json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// PATCH /api/diagrams/:diagramId/dependencies/:id
dependenciesRouter.patch(
    '/:diagramId/dependencies/:id',
    async (req, res, next) => {
        try {
            const { id } = req.params;
            await Dependency.updateOne({ id }, { $set: req.body });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/dependencies/:id
dependenciesRouter.delete(
    '/:diagramId/dependencies/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            await Dependency.deleteOne({ id, diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/dependencies  (bulk)
dependenciesRouter.delete(
    '/:diagramId/dependencies',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await Dependency.deleteMany({ diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);
