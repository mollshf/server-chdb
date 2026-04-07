import { Router } from 'express';
import { CustomType } from '../models/custom-type.js';

export const customTypesRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/custom-types
customTypesRouter.get('/:diagramId/custom-types', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const items = await CustomType.find({ diagramId })
            .sort({ name: 1 })
            .lean();
        res.json(items.map((ct) => strip(ct as unknown as Record<string, unknown>)));
    } catch (err) {
        next(err);
    }
});

// GET /api/diagrams/:diagramId/custom-types/:id
customTypesRouter.get(
    '/:diagramId/custom-types/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            const item = await CustomType.findOne({ id, diagramId }).lean();
            if (!item) {
                res.status(404).json({ error: 'CustomType not found' });
                return;
            }
            res.json(strip(item as unknown as Record<string, unknown>));
        } catch (err) {
            next(err);
        }
    }
);

// POST /api/diagrams/:diagramId/custom-types
customTypesRouter.post(
    '/:diagramId/custom-types',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await CustomType.create({ ...req.body, diagramId });
            res.status(201).json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// PATCH /api/diagrams/:diagramId/custom-types/:id
customTypesRouter.patch(
    '/:diagramId/custom-types/:id',
    async (req, res, next) => {
        try {
            const { id } = req.params;
            await CustomType.updateOne({ id }, { $set: req.body });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/custom-types/:id
customTypesRouter.delete(
    '/:diagramId/custom-types/:id',
    async (req, res, next) => {
        try {
            const { diagramId, id } = req.params;
            await CustomType.deleteOne({ id, diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);

// DELETE /api/diagrams/:diagramId/custom-types  (bulk)
customTypesRouter.delete(
    '/:diagramId/custom-types',
    async (req, res, next) => {
        try {
            const { diagramId } = req.params;
            await CustomType.deleteMany({ diagramId });
            res.json({ ok: true });
        } catch (err) {
            next(err);
        }
    }
);
