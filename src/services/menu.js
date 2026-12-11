import { Items } from '../modeles/menu.js'
import { HttpError } from '../errors/HttpError.js'

export async function listerItems(category) {
    const items = await Items.lister();
    if (!category) return items;

    if (!['starter', 'main', 'dessert', 'drink'].includes(category)) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'category doit être starter, main, dessert ou drink');
    }

    return items.filter((i) => i.category === category);
}

export async function trouverItems(id) {
    const items = await Items.trouverParId(id);
    if (!items) {
        throw new HttpError(404, 'NOT_FOUND', 'items introuvable.')
    }
    return items;

}

export async function validerItems({ name, category, priceCents, available }) {
    let erreurs = [];

    if (!Number.isInteger(priceCents) || priceCents <= 0) {
        erreurs.push('entier > 0')
    }

    if (typeof name !== 'string' || name.trim() === '') {
        erreurs.push('le nom doit etre la ')
    }

    if (!['starter', 'main', 'dessert', 'drink'].includes(category)) {
        erreurs.push('category doit être starter, main, dessert ou drink');
    }

    if (typeof available !== 'boolean') {
        erreurs.push('le numero')
    }



    if (erreurs.length > 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'items non valider', erreurs);
    }

    return true

}

export async function creerItems(donnees) {
    await validerItems(donnees);
    return Items.creer(donnees);
}

export async function remplacerItems(id, donnees) {
    await trouverItems(id);
    await validerItems(donnees);
return Items.modifier(id, {
  name: donnees.name,
  category: donnees.category,
  priceCents: donnees.priceCents,
  available: donnees.available,
});}

export async function supprimerItems(id) {
    const supprime = await Items.supprimer(id)
    if (!supprime) throw new HttpError(404, 'NOT_FOUND', 'items introuvable.');
}




//  id: n, number: n, seats: 4, status: 'free', serverId: null, guests: 0
