// TODO : doctor model


import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';

const doctorSchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    hprId: { type: String, required: true, unique: true },
    qualifications: [{ type: String, required: true }],
    specialization: { type: String, required: true },
    experience: { type: Number, required: true }, // in years
    consultationFees: { type: Number, required: true },
    clinicAddress: { type: String, required: true },
    password: { type: String, required: true, select: false },
});

// Hash password before saving
doctorSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

export const Doctor = model('Doctor', doctorSchema);