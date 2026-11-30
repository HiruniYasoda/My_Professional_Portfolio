import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
    {
        sectionTitle: { type: String, default: 'Contact Me' },
        links: [
            {
                id: { type: String },
                type: { type: String, default: 'custom' },
                title: { type: String, required: true },
                subtitle: { type: String, default: '' },
                url: { type: String, required: true },
            },
        ],
    },
    { timestamps: true, strict: false }
);

export const Contact = mongoose.model('Contact', contactSchema);