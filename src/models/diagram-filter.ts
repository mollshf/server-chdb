import mongoose, { Schema } from 'mongoose';

const diagramFilterSchema = new Schema(
    {
        diagramId: { type: String, required: true, unique: true },
        schemaIds: { type: [String] },
        tableIds: { type: [String] },
    },
    { timestamps: false }
);

export const DiagramFilter = mongoose.model(
    'DiagramFilter',
    diagramFilterSchema
);
