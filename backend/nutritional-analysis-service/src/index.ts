import express from 'express';
import cors from 'cors';
import userFoodRoutes from './routes/userFoodRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/analytics/user/food', userFoodRoutes);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});