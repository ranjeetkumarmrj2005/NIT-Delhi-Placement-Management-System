import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Enforces a build-time import boundary so development previews, synthetic fixtures,
 * and showcase modules are severed from production Rollup graphs before bundling.
 */
function devPreviewBoundaryPlugin(mode: string): Plugin {
  const virtualDisabledId = '\0dev-preview-disabled';

  return {
    name: 'dev-preview-production-boundary',
    enforce: 'pre',
    resolveId(source) {
      if (mode !== 'production') {
        return null;
      }

      if (
        source.includes('syntheticDashboardData') ||
        source.includes('DesignSystemShowcase') ||
        source.includes('DevPreviewPanel')
      ) {
        throw new Error(
          `Production build blocked forbidden dev-only module import: ${source}`,
        );
      }

      if (source.endsWith('/DevPreviewHost') || source.endsWith('/DevPreviewHost.tsx')) {
        return virtualDisabledId;
      }

      return null;
    },
    load(id) {
      if (id === virtualDisabledId) {
        return 'export function DevPreviewHost() { return null; }';
      }
      return null;
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [devPreviewBoundaryPlugin(mode), react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
}));
