import express from 'express';
import { Contact } from '../models/Contact.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET /api/contact
router.get('/', async (req, res) => {
    try {
        let contact = await Contact.findOne();
        if (!contact) {
            contact = await Contact.create({});
        }
        res.json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/contact (Protected)
router.put('/', authenticateAdmin, async (req, res) => {
    try {
        const updated = await Contact.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;