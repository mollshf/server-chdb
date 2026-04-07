import { Router } from 'express';
import { Table } from '../models/table.js';

export const tablesRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/tables
tablesRouter.get('/:diagramId/tables', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const tables = await Table.find({ diagramId }).lean();
        res.json(tables.map((t) => strip(t as unknown as Record<string, unknown>)));
    } catch (err) {
        next(err);
    }
});

// GET /api/diagrams/:diagramId/tables/:id
tablesRouter.get('/:diagramId/tables/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        const table = await Table.findOne({ id, diagramId }).lean();
        if (!table) {
            res.status(404).json({ error: 'Table not found' });
            return;
        }
        res.json(strip(table as unknown as Record<string, unknown>));
    } catch (err) {
        next(err);
    }
});

// POST /api/diagrams/:diagramId/tables
tablesRouter.post('/:diagramId/tables', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Table.create({ ...req.body, diagramId });
        res.status(201).json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// PUT /api/diagrams/:diagramId/tables
tablesRouter.put('/:diagramId/tables', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const table = req.body;
        await Table.findOneAndUpdate(
            { id: table.id, diagramId },
            { $set: { ...table, diagramId } },
            { upsert: true }
        );
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// PATCH /api/diagrams/:diagramId/tables/:id
tablesRouter.patch('/:diagramId/tables/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        await Table.updateOne({ id }, { $set: req.body });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/tables/:id
tablesRouter.delete('/:diagramId/tables/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        await Table.deleteOne({ id, diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/tables  (bulk delete all)
tablesRouter.delete('/:diagramId/tables', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Table.deleteMany({ diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});
