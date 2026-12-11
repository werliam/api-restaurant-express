let orders = [];
let prochainId = orders.length + 1;

export const Orders = {
    async lister() {
        return orders;
    },

    async trouverParId(id) {
        return orders.find(t => t.id === Number(id)) ?? null;
    },



    async creer({ tableId, serverId, items }) {
        const item = { id: prochainId++, tableId, serverId, items, createdAt: new Date().toISOString() };
        orders.push(item)
        return item
    },

    async modifier(id, champs) {
        const item = orders.find(t => t.id === Number(id))
        if (!item) return null;
        Object.assign(item, champs)
        return item
    },
}