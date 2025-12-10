import { IAuthStrategy } from './IAuthStrategy';
import { Admin } from '../models/Admin';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export class AdminAuthStrategy implements IAuthStrategy {

    // Allow creating admin accounts so admin data is stored
    async signup(data: any): Promise<any> {
        const { name, email, password } = data;

        if (!name || !email || !password) {
            throw new Error('name, email and password are required');
        }

        const existing = await Admin.findOne({ email });
        if (existing) {
            throw new Error('Admin with this email already exists.');
        }

        const admin = new Admin({ name, email, password });
        await admin.save();

        const adminObj = admin.toObject();
        return { status: 'success', data: { ...adminObj, password: undefined } };
    }

    async login(credentials: any) {
        const secret = process.env.JWT_SECRET || "HexaByte@SIH2025-JWT-Secret-Key";

        const { email, password } = credentials;
        
        const admin = await Admin.findOne({ email }).select('+password');
        if (!admin || !(await bcrypt.compare(password, admin.password))) {
            return null; // Invalid credentials
        }

        const token = jwt.sign({ id: admin._id, type: 'Admin' }, secret, {
            expiresIn: '90d',
        });

        return { token, user: { id: admin._id.toString(), name: admin.name, email: admin.email, role: 'Admin' } };
    }
}
