import app from './app';
import { verifyNeo4jConnection, closeNeo4j } from './infrastructure/neo4j.client';
import { verifyPostgresConnection, closePostgres } from './infrastructure/postgres.client';

const PORT = parseInt(process.env.PORT || '4000', 10);

async function bootstrap() {
  console.log('\n🚀 StoryVerse AI Backend starting...\n');

  // Verify database connections
  const [neo4jOk, pgOk] = await Promise.all([
    verifyNeo4jConnection(),
    verifyPostgresConnection(),
  ]);

  if (!neo4jOk || !pgOk) {
    console.error('❌ Database connection failed. Exiting.');
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`\n✅ StoryVerse Backend running on http://localhost:${PORT}`);
    console.log(`   Health: http://localhost:${PORT}/health`);
    console.log(`   Graph:  http://localhost:${PORT}/api/graph\n`);
  });

  // Graceful shutdown
  const shutdown = async () => {
    console.log('\n🛑 Shutting down gracefully...');
    server.close(async () => {
      await Promise.all([closeNeo4j(), closePostgres()]);
      console.log('✅ Shutdown complete');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

bootstrap().catch(err => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
