import { Tables } from '../modeles/tables.js'
import { HttpError } from '../errors/HttpError.js'

export async function listerTables(status) {
    const tables = await Tables.lister();
    if (!status) return tables;

    if (status !== 'free' && status !== 'occupied') {
        throw new HttpError(400, 'VALIDATION_ERROR', 'status doit être free ou occupied.');
    }

    return tables.filter((t) => t.status === status);
}

export async function trouverTables(id) {
    const table = await Tables.trouverParId(id);
    if (!table) {
        throw new HttpError(404, 'NOT_FOUND', 'table introuvable.')
    }
    return table;

}

export async function validerTable({ number, seats }) {
    let erreurs = [];
    if (!Number.isInteger(seats) || seats > 12 || seats < 1) {
        erreurs.push('place entre 1 et 12')
    }
    if (!Number.isInteger(number)) {
        erreurs.push('le numero')
    }
    if (erreurs.length > 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'table non valider', erreurs);
    }
    return true

}

export async function creerTables(donnees) {
    await validerTable(donnees);
    return Tables.creer(donnees);
}

export async function remplacerTables(id, donnees) {
    await trouverTables(id);
    await validerTable(donnees);
    return Tables.modifier(id, { number: donnees.number, seats: donnees.seats });
}

export async function supprimerTables(id) {
    const supprime = await Tables.supprimer(id)
    if (!supprime) throw new HttpError(404, 'NOT_FOUND', 'table introuvable.');
}

export async function installerClient(id, guests, staff) {
    const table = await trouverTables(id)

    if (!Number.isInteger(guests) || guests < 1 || guests > table.seats) {
        throw new HttpError(400, 'VALIDATION_ERROR', `guests doit être entre 1 et ${table.seats}.`);
    }
    if (table.status === 'occupied') {
        throw new HttpError(400, 'VALIDATION_ERROR', 'La table est déjà occupée.');
    }

    if (staff.role !== 'server') {
        throw new HttpError(403, 'FORBIDDEN', 'tes pas un serveur tu touche pas au client');
    }
    return Tables.modifier(id, { status: 'occupied', serverId: staff.id, guests });

}


export async function libererTable(id, staff) {
    const table = await trouverTables(id)

    if (staff.role !== 'server') {
        throw new HttpError(403, 'FORBIDDEN', 'tes pas un serveur tu touche pas au client');
    }


    if (table.serverId !== staff.id) {
        throw new HttpError(403, 'FORBIDDEN', 'tes pas un le bon serveur ');

    }


    return Tables.modifier(id, { status: 'free', serverId: null, guests: 0 });
}



//  id: n, number: n, seats: 4, status: 'free', serverId: null, guests: 0
