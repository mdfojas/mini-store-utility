import type { Router } from 'express';
import { getItemById, createItem } from './items';
import { errorHandler } from '../middleware';

export function setupRoutes(router: Router) {
  // Item routes
  router.get('/items/:id', getItemById);
  router.post('/items', createItem);

  // Error handler (must be last)
  router.use(errorHandler);
}
