import path from 'node:path';
import { fileURLToPath } from 'node:url';

const frontendRoot = path.dirname(fileURLToPath(import.meta.url));

export default {
  outputFileTracingRoot: path.join(frontendRoot, '..'),
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  devIndicators: false,
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  async rewrites() { return [
    { source: '/uploads/:path*', destination: `${process.env.BACKEND_URL || 'http://localhost:5001'}/uploads/:path*` },
    { source: '/api/:path*', destination: `${process.env.BACKEND_URL || 'http://localhost:5001'}/api/:path*` }
  ]; }
};
