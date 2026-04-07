import mongoose, { Schema } from 'mongoose';

const noteSchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        content: { type: String, default: '' },
        x: { type: Number, default: 0 },
        y: { type: Number, default: 0 },
        width: { type: Number, default: 200 },
        height: { type: Number, default: 200 },
        color: { type: String, default: '#6366f1' },
        order: { type: Number },
    },
    { timestamps: false }
);

noteSchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const Note = mongoose.model('Note', noteSchema);
