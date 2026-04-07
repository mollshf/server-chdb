import mongoose, { Schema } from 'mongoose';

const dataTypeSchema = new Schema(
    { id: String, name: String },
    { _id: false }
);

const fieldSchema = new Schema(
    {
        id: { type: String, required: true },
        name: { type: String, required: true },
        type: { type: dataTypeSchema, required: true },
        primaryKey: { type: Boolean, default: false },
        unique: { type: Boolean, default: false },
        nullable: { type: Boolean, default: true },
        increment: { type: Boolean, default: null },
        isArray: { type: Boolean, default: null },
        createdAt: { type: Number },
        characterMaximumLength: { type: String, default: null },
        precision: { type: Number, default: null },
        scale: { type: Number, default: null },
        default: { type: String, default: null },
        collation: { type: String, default: null },
        comments: { type: String, default: null },
        check: { type: String, default: null },
    },
    { _id: false }
);

const indexSchema = new Schema(
    {
        id: { type: String, required: true },
        name: { type: String, default: '' },
        unique: { type: Boolean, default: false },
        fieldIds: [{ type: String }],
        createdAt: { type: Number },
        type: { type: String, default: null },
        isPrimaryKey: { type: Boolean, default: null },
    },
    { _id: false }
);

const checkConstraintSchema = new Schema(
    {
        id: { type: String, required: true },
        expression: { type: String, required: true },
        createdAt: { type: Number },
    },
    { _id: false }
);

const tableSchema = new Schema(
    {
        id: { type: String, required: true },
        diagramId: { type: String, required: true, index: true },
        name: { type: String, required: true },
        schema: { type: String, default: null },
        x: { type: Number, default: 0 },
        y: { type: Number, default: 0 },
        fields: { type: [fieldSchema], default: [] },
        indexes: { type: [indexSchema], default: [] },
        checkConstraints: { type: [checkConstraintSchema], default: null },
        color: { type: String, default: '#1a1a2e' },
        isView: { type: Boolean, default: false },
        isMaterializedView: { type: Boolean, default: null },
        createdAt: { type: Number },
        width: { type: Number, default: null },
        comments: { type: String, default: null },
        order: { type: Number, default: null },
        expanded: { type: Boolean, default: null },
        parentAreaId: { type: String, default: null },
    },
    { timestamps: false }
);

tableSchema.index({ id: 1, diagramId: 1 }, { unique: true });

export const Table = mongoose.model('Table', tableSchema);
