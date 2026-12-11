import express from "express";
import staffRoutes from './routes/staff.js';
import tablesRoutes from './routes/tables.js'
import menuRoutes from './routes/menu.js'
import ordersRoutes from './routes/orders.js'
const app = express();
app.use(express.json());

import { errorsHandler } from "./middlewares/errorHandler.js";


app.use('/staff', staffRoutes)
app.use('/tables', tablesRoutes);
app.use('/menu-items', menuRoutes)
app.use('/orders', ordersRoutes);
app.use(errorsHandler)

app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});