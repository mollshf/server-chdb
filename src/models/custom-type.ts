import mongoose, { Schema } from 'mongoose';

const customTypeFieldSchema = new Schema(
    { field: String, type: String },
    { _id: false }
);

const customTypeSchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        schema: { type: String, default: null },
        name: { type: String, required: true },
        kind: { type: String, enum: ['enum', 'composite'], required: true },
        values: { type: [String], default: null },
        fields: { type: [customTypeFieldSchema], default: null },
        order: { type: Number, default: null },
    },
    { timestamps: false }
);

customTypeSchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const CustomType = mongoose.model('CustomType', customTypeSchema);
