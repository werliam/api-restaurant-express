import * as service from '../services/staff.js'


export async function lister(req,res) {
    res.status(200).json(await service.listerStaff())
}

export async function trouver(req,res) {
    res.status(200).json(await service.trouverStaff(req.params.id))
}

export async function creer(req,res) {
    res.status(201).json(await service.creerStaff(req.body??{}))
}