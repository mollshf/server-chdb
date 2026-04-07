import mongoose, { Schema } from 'mongoose';

const areaSchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        name: { type: String, required: true },
        x: { type: Number, default: 0 },
        y: { type: Number, default: 0 },
        width: { type: Number, default: 200 },
        height: { type: Number, default: 200 },
        color: { type: String, default: '#6366f1' },
        order: { type: Number },
    },
    { timestamps: false }
);

areaSchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const Area = mongoose.model('Area', areaSchema);
