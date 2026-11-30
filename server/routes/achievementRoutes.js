import express from 'express';
import { Achievement } from '../models/Achievement.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const achievements = await Achievement.find().sort({ createdAt: -1 });
        res.json(achievements);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', authenticateAdmin, async (req, res) => {
    try {
        const newItem = new Achievement(req.body);
        const saved = await newItem.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Achievement.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticateAdmin, async (req, res) => {
    try {
        await Achievement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Achievement deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;