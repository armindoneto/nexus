import type { SystemVersions } from './types';

declare global {
  /** Versões do app e dos módulos, lidas do package.json no build (ver vite.config.ts). */
  const __VERSOES__: SystemVersions;
}
