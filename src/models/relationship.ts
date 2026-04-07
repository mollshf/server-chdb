import mongoose, { Schema } from 'mongoose';

const relationshipSchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        name: { type: String, required: true },
        sourceSchema: { type: String, default: null },
        sourceTableId: { type: String, required: true },
        targetSchema: { type: String, default: null },
        targetTableId: { type: String, required: true },
        sourceFieldId: { type: String, required: true },
        targetFieldId: { type: String, required: true },
        sourceCardinality: {
            type: String,
            enum: ['one', 'many'],
            required: true,
        },
        targetCardinality: {
            type: String,
            enum: ['one', 'many'],
            required: true,
        },
        createdAt: { type: Number },
    },
    { timestamps: false }
);

relationshipSchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const Relationship = mongoose.model('Relationship', relationshipSchema);
