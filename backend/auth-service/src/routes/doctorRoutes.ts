//TODO : create the routes for doctor registration and login

//DONE : create the routes for doctor registration and login


import { Router } from 'express';
import { doctorSignup, doctorLogin } from '../controller/doctorAuthController';

const router = Router();

// @desc    Register a new doctor
router.post('/signup', doctorSignup);


// @desc    Authenticate doctor & get token
router.post('/login', doctorLogin);

export default router;