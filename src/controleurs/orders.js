import * as service from '../services/orders.js'


export async function lister(req, res) {
    res.status(200).json(await service.listerOrders(req.query.tableId))
}

export async function trouver(req, res) {
    res.status(200).json(await service.trouverOrder(req.params.id))
}

export async function creer(req, res) {
    res.status(201).json(await service.creerOrder(req.body ?? {},req.staff))
}

export async function modifier(req, res) {
    res.json(await service.remplacerPlats(req.params.id, req.body?.items, req.staff))
}

export async function calculer(req,res) {
    res.json(await service.calculerAddition(req.params.id))
}
