

import { IAuthStrategy } from './IAuthStrategy';
import { Patient } from '../models/Patients';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { env } from 'process';

dotenv.config();

export class PatientAuthStrategy implements IAuthStrategy {


    async signup(data: any) : Promise<any> {
        const { fullName, email, phone, abhaId, dob, gender, password, ...rest } = data;
        
        const existingPatient = await Patient.findOne({ email });
        if (existingPatient) {
            throw new Error('Patient with this email already exists.');
        }

        const patient = new Patient({ fullName, email, phone, abhaId, dob, gender, password, ...rest });
        await patient.save();
        
        // Return patient data without password
        const patientObj = patient.toObject();
        return {"status": "success", "data": { ...patientObj, password: undefined }};
    }

    async login(credentials: any) {

        const secret=process.env.JWT_SECRET || "HexaByte@SIH2025-JWT-Secret-Key";

        const { email, password } = credentials;
        
        const patient = await Patient.findOne({ email }).select('+password');
        if (!patient || !(await bcrypt.compare(password, patient.password))) {
            return null; // Invalid credentials
        }

        const token = jwt.sign({ id: patient._id, type: 'Patient' }, secret , {
            expiresIn: '90d',
        });

        return {
            token,
            user: {
                id: patient._id.toString(),   // <-- FIX HERE
                name: patient.fullName,
                email: patient.email,
                role: 'Patient'
            }
        };

    }
}
