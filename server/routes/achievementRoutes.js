import express from 'express';
import mongoose from 'mongoose';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// Schema for the entire Achievements Section
const achievementsSectionSchema = new mongoose.Schema(
    {
        teamName: { type: String, default: 'Idea Igniters' },
        teamLogo: { type: String, default: 'II.png' },
        youtubeUrl: { type: String, default: 'https://youtube.com' },
        achievements: [
            {
                id: String,
                rank: String,
                title: String,
                description: String,
                organization: String,
                image: String,
                stars: Number,
            },
        ],
    },
    { timestamps: true }
);

const AchievementsSection = mongoose.models.AchievementsSection || mongoose.model('AchievementsSection', achievementsSectionSchema);

// GET /api/achievements
router.get('/', async (req, res) => {
    try {
        let data = await AchievementsSection.findOne();
        if (!data) {
            data = await AchievementsSection.create({});
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/achievements (Admin Only)
router.put('/', authenticateAdmin, async (req, res) => {
    try {
        const updated = await AchievementsSection.findOneAndUpdate({}, req.body, {
            new: true,
            upsert: true,
        });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;