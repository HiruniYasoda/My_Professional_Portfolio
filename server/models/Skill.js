import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
    {
        headerTitle: { type: String, default: 'Technical Skills' },
        headerSubtitle: { type: String, default: 'My tech stack and proficiencies' },
        tabs: [
            {
                id: String,
                tabName: String,
                description: String,
                displayStyle: { type: String, default: 'bar' },
                categories: [
                    {
                        id: String,
                        title: String,
                        skills: [
                            {
                                id: String,
                                name: String,
                                level: Number,
                            },
                        ],
                    },
                ],
            },
        ],
    },
    { timestamps: true, strict: false }
);

export const Skill = mongoose.model('Skill', skillSchema);