import mongoose from 'mongoose';

const footerSchema = new mongoose.Schema(
    {
        brandName: { type: String, default: 'Hiruni' },
        brandHighlight: { type: String, default: 'Yasoda' },
        introText: { type: String, default: 'Full-stack developer crafting digital experiences.' },
        email: { type: String, default: 'hirunisethmini@gmail.com' },
        githubUrl: { type: String, default: 'https://github.com/HiruniYasoda' },
        linkedinUrl: { type: String, default: 'https://linkedin.com' },
        facebookUrl: { type: String, default: 'https://facebook.com' },
        instagramUrl: { type: String, default: 'https://instagram.com' },
        copyrightText: { type: String, default: 'Designed & Developed by Hiruni Yasoda' },
    },
    { timestamps: true, strict: false }
);

export const Footer = mongoose.model('Footer', footerSchema);