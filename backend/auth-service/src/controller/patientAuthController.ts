//TODO : register the patient
//TODO : login the patient  


import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { PatientAuthStrategy } from '../strategies/patientAuthStrategy';

export const patientSignup = async (req: Request, res: Response) => {
    try {
        const strategy = new PatientAuthStrategy();
        const authService = new AuthService(strategy);
        
        const patient = await authService.executeSignup(req.body);
        
        res.status(201).json({ status: 'success', data: { patient } });
    } catch (error :any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

export const patientLogin = async (req: Request, res: Response) => {
    try {
        const strategy = new PatientAuthStrategy();
        const authService = new AuthService(strategy);
        
        const result = await authService.executeLogin(req.body);

        if (!result) {
            return res.status(401).json({ status: 'fail', message: 'Invalid email or password' });
        }
        
        res.status(200).json({ status: 'success', token: result.token, user: result.user });
    } catch (error : any) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
