import { Router } from 'express';
import bcrypt from 'bcrypt';
import { User } from '../models/user.js';
import { signToken, requireAuth } from '../middleware/auth.js';

export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
    try {
        const { username, email, password, name } = req.body;

        if (!username || !email || !password || !name) {
            res.status(400).json({
                error: 'Username, email, password, and name are required',
            });
            return;
        }

        if (password.length < 6) {
            res.status(400).json({
                error: 'Password must be at least 6 characters',
            });
            return;
        }

        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            res.status(400).json({
                error: 'Username can only contain letters, numbers, and underscores',
            });
            return;
        }

        const existingUsername = await User.findOne({
            username: username.toLowerCase(),
        });
        if (existingUsername) {
            res.status(409).json({ error: 'Username already taken' });
            return;
        }

        const existingEmail = await User.findOne({
            email: email.toLowerCase(),
        });
        if (existingEmail) {
            res.status(409).json({ error: 'Email already registered' });
            return;
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({
            username: username.toLowerCase(),
            email: email.toLowerCase(),
            passwordHash,
            name,
        });

        const token = signToken({
            userId: user._id.toString(),
            username: user.username,
        });

        res.status(201).json({
            token,
            user: {
                id: user._id.toString(),
                username: user.username,
                email: user.email,
                name: user.name,
            },
        });
    } catch (err) {
        next(err);
    }
});

authRouter.post('/login', async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            res.status(400).json({
                error: 'Username and password are required',
            });
            return;
        }

        const user = await User.findOne({ username: username.toLowerCase() });
        if (!user) {
            res.status(401).json({ error: 'Invalid username or password' });
            return;
        }

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            res.status(401).json({ error: 'Invalid username or password' });
            return;
        }

        const token = signToken({
            userId: user._id.toString(),
            username: user.username,
        });

        res.json({
            token,
            user: {
                id: user._id.toString(),
                username: user.username,
                email: user.email,
                name: user.name,
            },
        });
    } catch (err) {
        next(err);
    }
});

authRouter.get('/me', requireAuth, async (req, res, next) => {
    try {
        const user = await User.findById(req.auth!.userId).lean();
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }
        res.json({
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            name: user.name,
        });
    } catch (err) {
        next(err);
    }
});
