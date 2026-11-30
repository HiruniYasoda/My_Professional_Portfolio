import express from 'express';
import { Education } from '../models/Education.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const education = await Education.find().sort({ createdAt: -1 });
        res.json(education);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', authenticateAdmin, async (req, res) => {
    try {
        const newEdu = new Education(req.body);
        const saved = await newEdu.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', authenticateAdmin, async (req, res) => {
    try {
        await Education.findByIdAndDelete(req.params.id);
        res.json({ message: 'Education deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;