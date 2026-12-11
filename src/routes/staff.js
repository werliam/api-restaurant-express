import { Router } from "express";
import * as controleur from '../controleurs/staff.js'

const routes = Router()


routes.get("/", controleur.lister)

routes.get("/:id", controleur.trouver)

routes.post("/", controleur.creer)

export default routes;