import { Router } from "express";
import * as controleur from '../controleurs/menu.js'
import { identifierStaff } from "../middlewares/identifierStaff.js";

const routes = Router()


routes.get("/", controleur.lister)

routes.get("/:id", controleur.trouver)

routes.post("/", controleur.creer)

routes.put('/:id', controleur.modifier)

routes.delete('/:id', controleur.supprimer)

export default routes;