import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { setupRoutes } from "./routes/routes";
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;


app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

setupRoutes(app);

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on http://localhost:${PORT}`);
});
