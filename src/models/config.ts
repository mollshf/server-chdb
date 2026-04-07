import mongoose, { Schema } from 'mongoose';

const configSchema = new Schema(
    {
        userId: { type: String, required: true, unique: true },
        defaultDiagramId: { type: String, default: '' },
        exportActions: [{ type: Date }],
    },
    { timestamps: false }
);

export const Config = mongoose.model('Config', configSchema);
