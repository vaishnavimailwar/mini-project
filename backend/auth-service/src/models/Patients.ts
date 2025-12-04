// TODO : patients model

import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';

const patientSchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    abhaId: { type: String, required: false, unique: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ['Male', 'Female'], required: true },
    height: { type: Number }, 
    weight: { type: Number },
    knownAllergies: [{ type: String }],
    medicalHistory: [{ type: String }],
    password: { type: String, required: true, select: false },
});

// Hash password before saving
patientSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

export const Patient = model('Patient', patientSchema);