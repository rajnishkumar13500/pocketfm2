import neo4j, { Driver, Session } from 'neo4j-driver';

let driver: Driver | null = null;

export function getNeo4jDriver(): Driver {
  if (!driver) {
    const uri = process.env.NEO4J_URI || 'bolt://localhost:7687';
    const user = process.env.NEO4J_USER || 'neo4j';
    const password = process.env.NEO4J_PASSWORD || 'storyverse123';

    driver = neo4j.driver(uri, neo4j.auth.basic(user, password), {
      maxConnectionPoolSize: 50,
      connectionAcquisitionTimeout: 30000,
    });

    console.log(`[Neo4j] Connected to ${uri}`);
  }
  return driver;
}

export function getNeo4jSession(): Session {
  return getNeo4jDriver().session({ database: 'neo4j' });
}

export async function closeNeo4j(): Promise<void> {
  if (driver) {
    await driver.close();
    driver = null;
    console.log('[Neo4j] Connection closed');
  }
}

export async function verifyNeo4jConnection(): Promise<boolean> {
  const session = getNeo4jSession();
  try {
    await session.run('RETURN 1');
    console.log('[Neo4j] ✅ Connection verified');
    return true;
  } catch (err) {
    console.error('[Neo4j] ❌ Connection failed:', err);
    return false;
  } finally {
    await session.close();
  }
}
