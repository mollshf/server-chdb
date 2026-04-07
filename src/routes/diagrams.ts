import { Router } from 'express';
import { Diagram } from '../models/diagram.js';
import { Table } from '../models/table.js';
import { Relationship } from '../models/relationship.js';
import { Dependency } from '../models/dependency.js';
import { Area } from '../models/area.js';
import { Note } from '../models/note.js';
import { CustomType } from '../models/custom-type.js';

export const diagramsRouter = Router();

function stripMongoFields(doc: Record<string, unknown>) {
    const { _id, __v, ...rest } = doc;
    return rest;
}

// GET /api/diagrams
diagramsRouter.get('/', async (req, res, next) => {
    try {
        const includeTables = req.query.includeTables === 'true';
        const includeRelationships =
            req.query.includeRelationships === 'true';
        const includeDependencies = req.query.includeDependencies === 'true';
        const includeAreas = req.query.includeAreas === 'true';
        const includeCustomTypes = req.query.includeCustomTypes === 'true';
        const includeNotes = req.query.includeNotes === 'true';

        const userId = req.auth!.userId;
        const diagrams = await Diagram.find({ userId }).lean();
        const result = await Promise.all(
            diagrams.map(async (d) => {
                const diagram: Record<string, unknown> = stripMongoFields(
                    d as unknown as Record<string, unknown>
                );
                if (includeTables)
                    diagram.tables = (
                        await Table.find({ diagramId: d.id }).lean()
                    ).map((t) =>
                        stripMongoFields(
                            t as unknown as Record<string, unknown>
                        )
                    );
                if (includeRelationships)
                    diagram.relationships = (
                        await Relationship.find({ diagramId: d.id }).lean()
                    ).map((r) =>
                        stripMongoFields(
                            r as unknown as Record<string, unknown>
                        )
                    );
                if (includeDependencies)
                    diagram.dependencies = (
                        await Dependency.find({ diagramId: d.id }).lean()
                    ).map((dep) =>
                        stripMongoFields(
                            dep as unknown as Record<string, unknown>
                        )
                    );
                if (includeAreas)
                    diagram.areas = (
                        await Area.find({ diagramId: d.id }).lean()
                    ).map((a) =>
                        stripMongoFields(
                            a as unknown as Record<string, unknown>
                        )
                    );
                if (includeCustomTypes)
                    diagram.customTypes = (
                        await CustomType.find({ diagramId: d.id })
                            .sort({ name: 1 })
                            .lean()
                    ).map((ct) =>
                        stripMongoFields(
                            ct as unknown as Record<string, unknown>
                        )
                    );
                if (includeNotes)
                    diagram.notes = (
                        await Note.find({ diagramId: d.id }).lean()
                    ).map((n) =>
                        stripMongoFields(
                            n as unknown as Record<string, unknown>
                        )
                    );
                return diagram;
            })
        );

        res.json(result);
    } catch (err) {
        next(err);
    }
});

// GET /api/diagrams/:id
diagramsRouter.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.auth!.userId;
        const d = await Diagram.findOne({ id, userId }).lean();
        if (!d) {
            res.status(404).json({ error: 'Diagram not found' });
            return;
        }

        const includeTables = req.query.includeTables === 'true';
        const includeRelationships =
            req.query.includeRelationships === 'true';
        const includeDependencies = req.query.includeDependencies === 'true';
        const includeAreas = req.query.includeAreas === 'true';
        const includeCustomTypes = req.query.includeCustomTypes === 'true';
        const includeNotes = req.query.includeNotes === 'true';

        const diagram: Record<string, unknown> = stripMongoFields(
            d as unknown as Record<string, unknown>
        );

        if (includeTables)
            diagram.tables = (
                await Table.find({ diagramId: id }).lean()
            ).map((t) =>
                stripMongoFields(t as unknown as Record<string, unknown>)
            );
        if (includeRelationships)
            diagram.relationships = (
                await Relationship.find({ diagramId: id })
                    .sort({ name: 1 })
                    .lean()
            ).map((r) =>
                stripMongoFields(r as unknown as Record<string, unknown>)
            );
        if (includeDependencies)
            diagram.dependencies = (
                await Dependency.find({ diagramId: id }).lean()
            ).map((dep) =>
                stripMongoFields(dep as unknown as Record<string, unknown>)
            );
        if (includeAreas)
            diagram.areas = (
                await Area.find({ diagramId: id }).lean()
            ).map((a) =>
                stripMongoFields(a as unknown as Record<string, unknown>)
            );
        if (includeCustomTypes)
            diagram.customTypes = (
                await CustomType.find({ diagramId: id })
                    .sort({ name: 1 })
                    .lean()
            ).map((ct) =>
                stripMongoFields(ct as unknown as Record<string, unknown>)
            );
        if (includeNotes)
            diagram.notes = (
                await Note.find({ diagramId: id }).lean()
            ).map((n) =>
                stripMongoFields(n as unknown as Record<string, unknown>)
            );

        res.json(diagram);
    } catch (err) {
        next(err);
    }
});

// POST /api/diagrams  (with nested data support)
diagramsRouter.post('/', async (req, res, next) => {
    try {
        const {
            tables,
            relationships,
            dependencies,
            areas,
            customTypes,
            notes,
            ...diagramData
        } = req.body;

        const userId = req.auth!.userId;
        await Diagram.create({ ...diagramData, userId });

        const diagramId = diagramData.id;
        const ops: Promise<unknown>[] = [];

        if (tables?.length)
            ops.push(
                Table.insertMany(
                    tables.map((t: Record<string, unknown>) => ({
                        ...t,
                        diagramId,
                    }))
                )
            );
        if (relationships?.length)
            ops.push(
                Relationship.insertMany(
                    relationships.map((r: Record<string, unknown>) => ({
                        ...r,
                        diagramId,
                    }))
                )
            );
        if (dependencies?.length)
            ops.push(
                Dependency.insertMany(
                    dependencies.map((d: Record<string, unknown>) => ({
                        ...d,
                        diagramId,
                    }))
                )
            );
        if (areas?.length)
            ops.push(
                Area.insertMany(
                    areas.map((a: Record<string, unknown>) => ({
                        ...a,
                        diagramId,
                    }))
                )
            );
        if (customTypes?.length)
            ops.push(
                CustomType.insertMany(
                    customTypes.map((ct: Record<string, unknown>) => ({
                        ...ct,
                        diagramId,
                    }))
                )
            );
        if (notes?.length)
            ops.push(
                Note.insertMany(
                    notes.map((n: Record<string, unknown>) => ({
                        ...n,
                        diagramId,
                    }))
                )
            );

        await Promise.all(ops);
        res.status(201).json({ id: diagramId });
    } catch (err) {
        next(err);
    }
});

// PATCH /api/diagrams/:id
diagramsRouter.patch('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.auth!.userId;
        const attributes = req.body;

        await Diagram.updateOne({ id, userId }, { $set: attributes });

        if (attributes.id && attributes.id !== id) {
            const newDiagramId = attributes.id;
            await Promise.all([
                Table.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
                Relationship.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
                Dependency.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
                Area.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
                CustomType.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
                Note.updateMany(
                    { diagramId: id },
                    { $set: { diagramId: newDiagramId } }
                ),
            ]);
        }

        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/diagrams/:id
diagramsRouter.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.auth!.userId;
        await Promise.all([
            Diagram.deleteOne({ id, userId }),
            Table.deleteMany({ diagramId: id }),
            Relationship.deleteMany({ diagramId: id }),
            Dependency.deleteMany({ diagramId: id }),
            Area.deleteMany({ diagramId: id }),
            CustomType.deleteMany({ diagramId: id }),
            Note.deleteMany({ diagramId: id }),
        ]);
        res.json({ ok: true });
    } catch (err) {
        next(err);
    }
});
