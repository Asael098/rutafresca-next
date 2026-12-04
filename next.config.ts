import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Evita que Next.js empaquete oracledb y typeorm en el bundle de Webpack/Turbopack
  serverExternalPackages: ['oracledb', 'typeorm'],
};

export default nextConfig;
