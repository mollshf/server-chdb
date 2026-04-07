import mongoose, { Schema } from 'mongoose';

const diagramSchema = new Schema(
    {
        id: { type: String, required: true, unique: true },
        userId: { type: String, required: true, index: true },
        name: { type: String, required: true },
        databaseType: { type: String, required: true },
        databaseEdition: { type: String },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now },
    },
    { timestamps: false }
);

export const Diagram = mongoose.model('Diagram', diagramSchema);
