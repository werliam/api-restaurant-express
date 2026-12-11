import * as service from '../services/tables.js'


export async function lister(req, res) {
    res.status(200).json(await service.listerTables(req.query.status))
}

export async function trouver(req, res) {
    res.status(200).json(await service.trouverTables(req.params.id))
}

export async function creer(req, res) {
    res.status(201).json(await service.creerTables(req.body ?? {}))
}

export async function supprimer(req, res) {
    await service.supprimerTables(req.params.id);
    res.status(204).end();
}

export async function modifier(req, res) {
    res.json(await service.remplacerTables(req.params.id, req.body ?? {}))
}

export async function installer(req, res) {
    res.json(await service.installerClient(req.params.id, req.body?.guests, req.staff));
}

export async function liberer(req, res) {
    res.json(await service.libererTable(req.params.id, req.staff));
}