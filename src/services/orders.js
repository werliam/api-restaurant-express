import { HttpError } from '../errors/HttpError.js'
import { Orders } from '../modeles/orders.js'
import { Items } from '../modeles/menu.js'
import { trouverTables } from './tables.js';
import { it } from 'vitest';


export async function listerOrders(tableId) {
    const orders = await Orders.lister();
    if (!tableId) return orders;

    const id = Number(tableId);
    if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'tableId doit être un entier positif.');
    }

    return orders.filter((o) => o.tableId === id);
}

export async function trouverOrder(id) {
    const orders = await Orders.trouverParId(id);
    if (!orders) {
        throw new HttpError(404, 'NOT_FOUND', 'order introuvable.')
    }
    return orders;

}

async function preparerPlats(items) {
    if (!Array.isArray(items) || items.length < 1 || items.length > 20) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'order introuvable.')
    }
    const plats = []
    for (const plat of items) {
        const item = await Items.trouverParId(plat.menuItemId)
        if (!item) {
            throw new HttpError(400, 'VALIDATION_ERROR', 'item invalide.')
        }
        if (item.available === false) {
            throw new HttpError(400, 'VALIDATION_ERROR', 'item pas available.')
        }
        if (plat.quantity < 1 || plat.quantity > 20) {
            throw new HttpError(400, 'VALIDATION_ERROR', 'quantiter entre 1 et 20.')
        }
        if (!Number.isInteger(plat.quantity)) {
            throw new HttpError(400, 'VALIDATION_ERROR', 'quantiter doit etre une entier .')
        }

        plats.push({ menuItemId: item.id, name: item.name, quantity: plat.quantity, unitPriceCents: item.priceCents });
    }
    return plats;
}

export async function creerOrder({ tableId, items }, staff) {
    const table = await trouverTables(tableId)
    const plats = await preparerPlats(items)
    if (table.serverId !== staff.id) {
        throw new HttpError(403, 'FORBIDDEN', 'pas ta table ca');
    }
    return Orders.creer({ tableId: table.id, serverId: staff.id, items: plats })

}

export async function remplacerPlats(id, items, staff) {
    const table = await trouverOrder(id)
    const plats = await preparerPlats(items)
    if (table.serverId !== staff.id) {
        throw new HttpError(403, 'FORBIDDEN', 'pas ta table ca');
    }
    return Orders.modifier(id, { items: plats })
}

export async function calculerAddition(id) {
    const table = await trouverOrder(id)
    let subtotalCents = 0;

    for (const plat of table.items) {
        subtotalCents += plat.unitPriceCents * plat.quantity
    }
    const tpsCents = Math.round(subtotalCents * 0.05)
    const tvqCents = Math.round(subtotalCents * 0.09975)
    const totalCents = tpsCents + tvqCents + subtotalCents
    return { orderId: table.id, subtotalCents, tpsCents, tvqCents,totalCents }
}