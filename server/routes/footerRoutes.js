import express from 'express';
import { Footer } from '../models/Footer.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/footer
router.get('/', async (req, res) => {
    try {
        let footer = await Footer.findOne();
        if (!footer) {
            footer = await Footer.create({});
        }
        res.json(footer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/footer (Protected)
router.put('/', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Footer.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;