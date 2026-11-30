import express from 'express';
import { Skill } from '../models/Skill.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/skills
router.get('/', async (req, res) => {
    try {
        let skillData = await Skill.findOne();
        if (!skillData) {
            skillData = await Skill.create({});
        }
        res.json(skillData);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/skills (Protected)
router.put('/', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Skill.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;