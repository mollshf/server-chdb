import mongoose, { Schema } from 'mongoose';

const dependencySchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        schema: { type: String, default: null },
        tableId: { type: String, required: true },
        dependentSchema: { type: String, default: null },
        dependentTableId: { type: String, required: true },
        createdAt: { type: Number },
    },
    { timestamps: false }
);

dependencySchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const Dependency = mongoose.model('Dependency', dependencySchema);
