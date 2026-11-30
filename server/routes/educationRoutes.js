import express from 'express';
import mongoose from 'mongoose';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

const educationSectionSchema = new mongoose.Schema(
  {
    timeline: { type: Array, default: [] },
    otherQualifications: { type: Array, default: [] },
  },
  { timestamps: true, strict: false }
);

const EducationSection =
  mongoose.models.EducationSection ||
  mongoose.model('EducationSection', educationSectionSchema);

// GET /api/education
router.get('/', async (req, res) => {
  try {
    let data = await EducationSection.findOne();
    if (!data) {
      data = await EducationSection.create({});
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/education (Admin Only)
router.put('/', authenticateAdmin, async (req, res) => {
  try {
    const updated = await EducationSection.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
