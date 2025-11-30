import { startServer } from './server';
import { logger } from './shared';

async function main() {
  try {
    logger.info('Starting Store API...');
    
    // TODO: Initialize database connection
    // await initDatabase();
    
    await startServer();
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();
