import { Router } from "express";
import * as controleur from '../controleurs/orders.js'
import { identifierStaff } from "../middlewares/identifierStaff.js";

const routes = Router()


routes.get("/", controleur.lister)

routes.get("/:id", controleur.trouver)

routes.post("/", identifierStaff,controleur.creer)

routes.put('/:id/items', identifierStaff,controleur.modifier)

routes.get('/:id/bill',controleur.calculer)




export default routes;