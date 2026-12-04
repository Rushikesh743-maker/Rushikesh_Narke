import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const CERT_VIRTUAL_ID = 'virtual:certificate-files';
const RESOLVED_CERT_VIRTUAL_ID = `\0${CERT_VIRTUAL_ID}`;
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function normalizeSiteOrigin(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
    return null;
  } catch {
    return null;
  }
}

function certificateManifestPlugin(): Plugin {
  const rootDir = path.dirname(fileURLToPath(import.meta.url));
  const certificatesDir = path.resolve(rootDir, 'public', 'certificates');

  const scanCertificates = (): string[] => {
    try {
      return fs
        .readdirSync(certificatesDir, { withFileTypes: true })
        .filter(
          (entry) =>
            entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
        )
        .map((entry) => entry.name)
        .sort();
    } catch {
      return [];
    }
  };

  return {
    name: 'portfolio-certificate-manifest',
    resolveId(id) {
      if (id === CERT_VIRTUAL_ID) return RESOLVED_CERT_VIRTUAL_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_CERT_VIRTUAL_ID) return null;
      const files = scanCertificates();
      return `export const availableCertificateFiles = ${JSON.stringify(files)};`;
    },
    configureServer(server) {
      server.watcher.add(certificatesDir);
      const invalidateIfRelevant = (changedPath: string) => {
        if (!changedPath.startsWith(certificatesDir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_CERT_VIRTUAL_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', invalidateIfRelevant);
      server.watcher.on('unlink', invalidateIfRelevant);
    },
  };
}

/**
 * When `VITE_SITE_URL` is configured at build time, stamps the real production domain
 * into `dist/index.html`, `dist/sitemap.xml`, and `dist/robots.txt`. Leaves zero
 * guessed/fake canonical domains when `VITE_SITE_URL` is unset.
 */
function seoDomainBuildPlugin(siteOrigin: string | null): Plugin {
  let outDir = 'dist';

  return {
    name: 'portfolio-seo-domain-build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (!siteOrigin) return html;
      return html
        .replace(
          /<meta name="robots" content="index, follow" \/>/,
          `<meta name="robots" content="index, follow" />\n    <link rel="canonical" href="${siteOrigin}/" />`,
        )
        .replace(
          /<meta property="og:title"/,
          `<meta property="og:url" content="${siteOrigin}/" />\n    <meta property="og:title"`,
        )
        .replaceAll('content="/og-portfolio.png"', `content="${siteOrigin}/og-portfolio.png"`)
        .replaceAll('"/images/developer-about-portrait.png"', `"${siteOrigin}/images/developer-about-portrait.png"`);
    },
    closeBundle() {
      if (!siteOrigin) return;

      const sitemapPath = path.join(outDir, 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        const raw = fs.readFileSync(sitemapPath, 'utf8');
        const updated = raw.replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${siteOrigin}$1</loc>`);
        fs.writeFileSync(sitemapPath, updated, 'utf8');
      }

      const robotsPath = path.join(outDir, 'robots.txt');
      if (fs.existsSync(robotsPath)) {
        const raw = fs.readFileSync(robotsPath, 'utf8').trimEnd();
        const withoutComment = raw.replace(/^#.*$/gm, '').trimEnd();
        fs.writeFileSync(
          robotsPath,
          `${withoutComment}\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
          'utf8',
        );
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const rootDir = path.dirname(fileURLToPath(import.meta.url));
  const env = loadEnv(mode, rootDir, '');
  const siteOrigin = normalizeSiteOrigin(process.env.VITE_SITE_URL ?? env.VITE_SITE_URL);

  return {
    plugins: [react(), certificateManifestPlugin(), seoDomainBuildPlugin(siteOrigin)],
    assetsInclude: ['**/*.glb', '**/*.gltf'],
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!/[\\/]node_modules[\\/]/.test(id)) return undefined;
            if (/[\\/]node_modules[\\/]three[\\/]examples[\\/]/.test(id)) {
              return 'vendor-three-addons';
            }
            if (/[\\/]node_modules[\\/]three[\\/]/.test(id)) {
              return 'vendor-three';
            }
            if (/[\\/]node_modules[\\/]@react-three[\\/]/.test(id)) {
              return 'vendor-r3f';
            }
            return undefined;
          },
        },
      },
    },
  };
});
