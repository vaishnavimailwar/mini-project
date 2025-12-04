// Admin routes

import { Router } from 'express';
import { adminLogin, adminSignup } from '../controller/adminAuthController';

const router = Router();

// @desc    Create admin (one-time or as needed)
router.post('/signup', adminSignup);

// @desc    Authenticate admin & get token
router.post('/login', adminLogin);

export default router;
