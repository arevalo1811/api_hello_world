// Simula una "base de datos" en memoria (se reinicia al reiniciar el server)
let items = [
  { id: 1, name: 'Cuaderno', price: 2.5, stock: 10 },
  { id: 2, name: 'Lápiz',    price: 0.5, stock: 50 }
];

let nextId = 3;

export function listItems() {
  return items;
}

export function findItem(id) {
  return items.find(it => it.id === Number(id));
}

export function createItem(data) {
  const newItem = { id: nextId++, ...data };
  items.push(newItem);
  return newItem;
}

export function replaceItem(id, data) {
  const idx = items.findIndex(it => it.id === Number(id));
  if (idx === -1) return null;
  const updated = { id: Number(id), ...data }; // PUT: reemplazo completo
  items[idx] = updated;
  return updated;
}

export function patchItem(id, partial) {
  const idx = items.findIndex(it => it.id === Number(id));
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...partial }; // PATCH: actualización parcial
  return items[idx];
}

export function deleteItem(id) {
  const idx = items.findIndex(it => it.id === Number(id));
  if (idx === -1) return false;
  items.splice(idx, 1);
  return true;
}
