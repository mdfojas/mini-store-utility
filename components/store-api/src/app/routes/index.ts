import type { Router } from 'express';
import { getItemById, createItem, listAllItems } from './items';
import { errorHandler } from '../middlewares';

export function setupRoutes(router: Router) {
  // Item routes
  router.get('/items', listAllItems);
  router.get('/items/:id', getItemById);
  router.post('/items', createItem);

  // Error handler (must be last)
  router.use(errorHandler);
}
