import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
    {
        // Intro / Hero Data
        tagline: { type: String, default: 'Full-Stack Developer | AI & ML Enthusiast' },
        greeting: { type: String, default: 'Hi there, I am' },
        name: { type: String, default: 'Hiruni Yasoda' },
        bio: { type: String, default: 'Passionate developer driven by curiosity.' },
        profileImage: { type: String, default: 'hiruni.png' },
        stats: [
            {
                value: { type: String, default: '3+' },
                label: { type: String, default: 'YEARS EXP' },
            },
        ],
        // About Me Data
        aboutHeading: { type: String, default: 'About Me' },
        aboutParagraphs: [{ type: String }],
        cvUrl: { type: String, default: '' },
        githubUrl: { type: String, default: 'https://github.com/HiruniYasoda' },
        linkedinUrl: { type: String, default: 'https://linkedin.com' },
        platforms: [
            {
                name: { type: String },
                url: { type: String },
            },
        ],
    },
    { timestamps: true, strict: false }
);

export const Profile = mongoose.model('Profile', profileSchema);