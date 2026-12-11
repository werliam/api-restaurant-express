import express from "express";
import staffRoutes from './routes/staff.js'
const app = express();
app.use(express.json());

import { errorsHandler } from "./middlewares/errorHandler.js";


app.use('/staff',staffRoutes)
app.use(errorsHandler)

