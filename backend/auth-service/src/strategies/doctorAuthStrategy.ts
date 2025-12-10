

import { IAuthStrategy } from './IAuthStrategy';
import { Doctor } from '../models/Doctor';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export class DoctorAuthStrategy implements IAuthStrategy {
    async signup(data: any)  {
        const { email, password, ...rest } = data;

        const existingDoctor = await Doctor.findOne({ email });
        if (existingDoctor) {
            throw new Error('Doctor with this email already exists.');
        }

        const doctor = new Doctor({ email, password, ...rest });
        await doctor.save();
        
        const doctorObj = doctor.toObject();

        return {"status": "success", "data": { ...doctorObj, password: undefined }};
    }

    async login(credentials: any) {
        const { email, password } = credentials;

        const doctor = await Doctor.findOne({ email }).select('+password');
        if (!doctor || !(await bcrypt.compare(password, doctor.password))) {
            return null; // Invalid credentials
        }
        
        const token = jwt.sign({ id: doctor._id, type: 'Doctor' }, process.env.JWT_SECRET ||"HexaByte@SIH2025-JWT-Secret-Key", {
            expiresIn: '90d',
        });
        
        return { token, user: { id: doctor._id.toString(), name: doctor.fullName, email: doctor.email, role: 'Doctor' } };
    }
}
