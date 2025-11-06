import { Router } from 'express';
import { getAll, getOne } from '../controller/items.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getOne);
// router.post('/', createItem);
// router.put('/:id', replaceItem);
// router.patch('/:id', patchItem);
// router.delete('/:id', deleteItem);


export default router;
