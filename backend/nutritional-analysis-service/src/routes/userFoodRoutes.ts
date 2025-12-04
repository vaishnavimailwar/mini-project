import { Router } from 'express';
import { foodAnalysis } from '../controller/userFoodController';

const router = Router();


router.post('/food-analysis', foodAnalysis);

export default router;