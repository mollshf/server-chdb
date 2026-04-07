import { Router } from 'express';
import { DiagramFilter } from '../models/diagram-filter.js';

export const diagramFiltersRouter = Router();

// GET /api/diagram-filters/:diagramId
diagramFiltersRouter.get('/:diagramId', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const filter = await DiagramFilter.findOne({ diagramId }).lean();
        if (!filter) {
            res.status(404).json({ error: 'DiagramFilter not found' });
            return;
        }
        res.json({
            diagramId: filter.diagramId,
            schemaIds: filter.schemaIds,
            tableIds: filter.tableIds,
        });
    } catch (err) {
        next(err);
    }
});

// PUT /api/diagram-filters/:diagramId
diagramFiltersRouter.put('/:diagramId', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await DiagramFilter.findOneAndUpdate(
            { diagramId },
            { $set: { diagramId, ...req.body } },
            { upsert: true }
        );
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagram-filters/:diagramId
diagramFiltersRouter.delete('/:diagramId', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await DiagramFilter.deleteOne({ diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});
