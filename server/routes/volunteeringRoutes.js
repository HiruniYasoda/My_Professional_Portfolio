import express from 'express';
import { Volunteering } from '../models/Volunteering.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const items = await Volunteering.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', authenticateAdmin, async (req, res) => {
    try {
        const item = new Volunteering(req.body);
        const saved = await item.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Volunteering.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticateAdmin, async (req, res) => {
    try {
        await Volunteering.findByIdAndDelete(req.params.id);
        res.json({ message: 'Volunteering item deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;