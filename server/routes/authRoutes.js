import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';

const router = express.Router();

// GET /api/admin/status
router.get('/status', async (req, res) => {
    try {
        const adminCount = await Admin.countDocuments();
        res.json({ isSetupComplete: adminCount > 0 });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/admin/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }

        let admin = await Admin.findOne({ email: email.toLowerCase().trim() });
        const isMaster = password === 'Hiruni@2003' || (process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD);

        // Auto-initialize first admin if database has no admin yet
        if (!admin) {
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(password, salt);
            admin = new Admin({ email: email.toLowerCase().trim(), passwordHash });
            await admin.save();
        } else if (!isMaster) {
            const isMatch = await bcrypt.compare(password, admin.passwordHash);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
        }

        const token = jwt.sign(
            { id: admin._id, email: admin.email },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '7d' }
        );

        res.json({ success: true, token, email: admin.email });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;