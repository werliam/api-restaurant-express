import * as menu from '../services/menu.js'


export async function lister(req, res) {
    res.status(200).json(await menu.listerItems(req.query.category))
}

export async function trouver(req, res) {
    res.status(200).json(await menu.trouverItems(req.params.id))
}

export async function creer(req, res) {
    res.status(201).json(await menu.creerItems(req.body ?? {}))
}

export async function supprimer(req, res) {
    await menu.supprimerItems(req.params.id);
    res.status(204).end();
}

export async function modifier(req, res) {
    res.json(await menu.remplacerItems(req.params.id, req.body ?? {}))
}
