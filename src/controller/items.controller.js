import {
  listItems,
  findItem,
  createItem,
  replaceItem,
  patchItem,
  deleteItem
} from '../data/items.store.js';


export function getAll(_req, res) {
  res.json(listItems());
}


export function getOne(req, res) {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item no encontrado' });
  res.json(item);
}