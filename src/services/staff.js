import { Staff } from '../modeles/staff.js'
import { HttpError } from '../errors/HttpError.js'

export function listerStaff() {
    return Staff.lister()
}

export async function trouverStaff(id) {
    const membre = await Staff.trouverParId(id);
    if (!membre) {
        throw new HttpError(404, 'NOT_FOUND', 'Membre introuvable.')

    }
    return membre;

}
export async function creerStaff({ name, role }) {
    const erreurs = [];

    if (typeof name !== 'string' || name.trim() === '') {
        erreurs.push('nom est obligatoire.');
    }

    if (role !== 'server' && role !== 'kitchen') {
        erreurs.push('si ton role nest pas "server" ou "kitchen" tu nest personne !!!');
    }

    if (erreurs.length > 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Membre invalide.', erreurs);
    }


    return Staff.creer({ name, role });

}