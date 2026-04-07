import { Router } from 'express';
import { Note } from '../models/note.js';

export const notesRouter = Router();

function strip(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams/:diagramId/notes
notesRouter.get('/:diagramId/notes', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        const items = await Note.find({ diagramId }).lean();
        res.json(items.map((n) => strip(n as unknown as Record<string, unknown>)));
    } catch (err) {
        next(err);
    }
});

// GET /api/diagrams/:diagramId/notes/:id
notesRouter.get('/:diagramId/notes/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        const item = await Note.findOne({ id, diagramId }).lean();
        if (!item) {
            res.status(404).json({ error: 'Note not found' });
            return;
        }
        res.json(strip(item as unknown as Record<string, unknown>));
    } catch (err) {
        next(err);
    }
});

// POST /api/diagrams/:diagramId/notes
notesRouter.post('/:diagramId/notes', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Note.create({ ...req.body, diagramId });
        res.status(201).json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// PATCH /api/diagrams/:diagramId/notes/:id
notesRouter.patch('/:diagramId/notes/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        await Note.updateOne({ id }, { $set: req.body });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/notes/:id
notesRouter.delete('/:diagramId/notes/:id', async (req, res, next) => {
    try {
        const { diagramId, id } = req.params;
        await Note.deleteOne({ id, diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:diagramId/notes  (bulk)
notesRouter.delete('/:diagramId/notes', async (req, res, next) => {
    try {
        const { diagramId } = req.params;
        await Note.deleteMany({ diagramId });
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});
