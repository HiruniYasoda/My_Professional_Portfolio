import express from 'express';
import mongoose from 'mongoose';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

const volunteeringSectionSchema = new mongoose.Schema(
  {
    volunteering: { type: Array, default: [] },
  },
  { timestamps: true, strict: false }
);

const VolunteeringSection =
  mongoose.models.VolunteeringSection ||
  mongoose.model('VolunteeringSection', volunteeringSectionSchema);

// GET /api/volunteering
router.get('/', async (req, res) => {
  try {
    let data = await VolunteeringSection.findOne();
    if (!data) {
      data = await VolunteeringSection.create({});
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/volunteering (Admin Only)
router.put('/', authenticateAdmin, async (req, res) => {
  try {
    const updated = await VolunteeringSection.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
