import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendRoot = path.dirname(fileURLToPath(import.meta.url));

export default {
  outputFileTracingRoot: path.join(backendRoot, '..'),
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next'
};
