import mongoose from 'mongoose';

const volunteeringSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        subHeading: { type: String, required: true },
        italic: { type: String, default: '' },
    },
    { timestamps: true }
);

export const Volunteering = mongoose.model('Volunteering', volunteeringSchema);