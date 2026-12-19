#!/usr/bin/env node
// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * CLI Entry Point
 */

import { SolanaMCPServer } from './server.js';

const server = new SolanaMCPServer();
server.run();
