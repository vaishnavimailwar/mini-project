// TODO : register the doctor
// TODO : login the doctor


import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { DoctorAuthStrategy } from '../strategies/doctorAuthStrategy';

export const doctorSignup = async (req: Request, res: Response) => {
    try {
        const strategy = new DoctorAuthStrategy();
        const authService = new AuthService(strategy);
        
        const doctor = await authService.executeSignup(req.body);
        
        res.status(201).json({ status: 'success', data: { doctor } });
    } catch (error :any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

export const doctorLogin = async (req: Request, res: Response) => {
    try {
        const strategy = new DoctorAuthStrategy();
        const authService = new AuthService(strategy);
        
        const result = await authService.executeLogin(req.body);
        
        if (!result) {
            return res.status(401).json({ status: 'fail', message: 'Invalid email or password' });
        }
        
        res.status(200).json({ status: 'success', token: result.token, user: result.user});
    } catch (error :any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
