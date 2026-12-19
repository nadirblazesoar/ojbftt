#!/usr/bin/env node
// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * CLI entry point for the Yields MCP server
 */

import { createYieldsServer } from './server';

async function main(): Promise<void> {
  const server = createYieldsServer();
  await server.run();
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
