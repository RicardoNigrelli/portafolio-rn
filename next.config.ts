import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // La portada nueva es la galería del prototipo; el resto de las rutas sigue igual
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/prototipo/maquetas.html' }], afterFiles: [], fallback: [] };
  },
  // Configuración para el workspace root warning
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
