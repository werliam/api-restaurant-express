import { seed } from "../data/seed.js";

let staff = structuredClone(seed.staff)

let prochainId = staff.length + 1;

export const Staff = {
    async lister() {
        return staff;
    },

    async trouverParId(id) {
        return staff.find(s => s.id === Number(id)) ?? null;
    },

    async creer({ name, role }) {
        const membre = { id: prochainId++, name, role };
        staff.push(membre)
        return membre
    }
}