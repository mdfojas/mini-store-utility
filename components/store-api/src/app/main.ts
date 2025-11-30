import { startServer } from './server';
import { logger } from './shared';
import { initializeDatabase } from './db';

async function main() {
  try {
    logger.info('Starting Store API...');
    
    // Initialize database
    await initializeDatabase();
    
    await startServer();
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();
