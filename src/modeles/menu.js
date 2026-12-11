import { seed } from "../data/seed.js";

let items = structuredClone(seed.menuItems)

let prochainId = items.length + 1;

export const Items = {
    async lister() {
        return items;
    },

    async trouverParId(id) {
        return items.find(t => t.id === Number(id)) ?? null;
    },

    async creer({ name, category, priceCents, available }) {
        const item = {id: prochainId++, name, category, priceCents, available };
        items.push(item)
        return item
    },

    async modifier(id, champs) {
        const item = items.find(t => t.id === Number(id))
        if (!item) return null;
        Object.assign(item, champs)
        return item
    },

    async supprimer(id) {
        const sauvegarde = items.length
        items = items.filter((t) => t.id !== Number(id));       // garde toutes SAUF celle-là
        return (items.length < sauvegarde);
    }
}