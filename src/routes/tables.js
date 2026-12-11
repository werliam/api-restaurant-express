import { Router } from "express";
import * as controleur from '../controleurs/tables.js'
import { identifierStaff } from "../middlewares/identifierStaff.js";

const routes = Router()


routes.get("/", controleur.lister)

routes.get("/:id", controleur.trouver)

routes.post("/", controleur.creer)

routes.put('/:id', controleur.modifier)

routes.delete('/:id', controleur.supprimer)

routes.post('/:id/seat', identifierStaff, controleur.installer);

routes.post('/:id/release', identifierStaff, controleur.liberer);

export default routes;