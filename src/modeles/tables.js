import { seed } from "../data/seed.js";

let tables = structuredClone(seed.tables)

let prochainId = tables.length + 1;

export const Tables = {
    async lister() {
        return tables;
    },

    async trouverParId(id) {
        return tables.find(t => t.id === Number(id)) ?? null;
    },

    async creer({ number, seats }) {
        const table = { id: prochainId++, number, seats, status: 'free', serverId: null, guests: 0 };
        tables.push(table)
        return table
    },

    async modifier(id, champs) {
        const table = tables.find(t => t.id === Number(id))
        if (!table) return null;
        Object.assign(table, champs)
        return table
    },

    async supprimer(id) {
        const sauvegarde = tables.length
        tables = tables.filter((t) => t.id !== Number(id));       // garde toutes SAUF celle-là
        return (tables.length < sauvegarde);
    }
}