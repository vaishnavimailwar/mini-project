// TODO : create the routes for patient registration and login

//DONE : create the routes for patient registration and login

import { Router } from 'express';
import { patientSignup, patientLogin } from '../controller/patientAuthController';

const router = Router();
// @desc    Register a new patient
router.post('/signup', patientSignup);
// @desc    Authenticate patient & get token
router.post('/login', patientLogin);

export default router;