// Admin signup and login

import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { AdminAuthStrategy } from '../strategies/adminAuthStrategy';

export const adminSignup = async (req: Request, res: Response) => {
    try {
        const strategy = new AdminAuthStrategy();
        const authService = new AuthService(strategy);

        const admin = await authService.executeSignup(req.body);
        res.status(201).json(admin);
    } catch (error: any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

export const adminLogin = async (req: Request, res: Response) => {
    try {
        const strategy = new AdminAuthStrategy();
        const authService = new AuthService(strategy);
        
        const result = await authService.executeLogin(req.body);

        if (!result) {
            return res.status(401).json({ status: 'fail', message: 'Invalid email or password' });
        }
        
        res.status(200).json({ status: 'success', token: result.token, user: result.user });
    } catch (error: any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
