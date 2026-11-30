import express from 'express';
import { Profile } from '../models/Profile.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/profile
router.get('/', async (req, res) => {
    try {
        let profile = await Profile.findOne();
        if (!profile) {
            profile = await Profile.create({});
        }
        res.json(profile);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/profile (Protected)
router.put('/', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Profile.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;