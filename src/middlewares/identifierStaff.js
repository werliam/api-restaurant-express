import { Staff } from '../modeles/staff.js';
import { HttpError } from '../errors/HttpError.js';

export async function identifierStaff(req, res, next) {
    const id = Number(req.get('X-Staff-Id'));

    if (id <= 0 || !Number.isInteger(id)) {
        throw new HttpError(401, 'UNAUTHENTICATED', 'En-tête X-Staff-Id manquant ou invalide.');
    }

    const membre = await Staff.trouverParId(id);
    if (!membre) {
        throw new HttpError(401, 'UNAUTHENTICATED', 'Membre du personnel inconnu.');
    }
    req.staff = membre;
    next();

}