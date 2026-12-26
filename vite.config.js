import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

/**
 * Automatically converts iPhone .HEIC photos dropped into ./photos into .jpg
 * on macOS using built-in `sips`, so dragging photos straight from Mac/iPhone works effortlessly.
 */
function heicAutoConvertPlugin() {
  const convertHeicInDir = (dir) => {
    if (process.platform !== 'darwin' || !fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        convertHeicInDir(fullPath);
      } else if (/\.heic$/i.test(entry.name)) {
        const jpgPath = fullPath.replace(/\.heic$/i, '.jpg');
        if (!fs.existsSync(jpgPath)) {
          try {
            execFileSync('/usr/bin/sips', [
              '-s',
              'format',
              'jpeg',
              '-s',
              'formatOptions',
              '92',
              fullPath,
              '--out',
              jpgPath,
            ], { stdio: 'ignore' });
            console.log(`[photos] Converted ${entry.name} -> ${path.basename(jpgPath)}`);
          } catch {
            // Ignore conversion failures silently
          }
        }
      }
    }
  };

  return {
    name: 'heic-auto-convert',
    buildStart() {
      convertHeicInDir(path.resolve(process.cwd(), 'photos'));
    },
    configureServer(server) {
      const photosDir = path.resolve(process.cwd(), 'photos');
      convertHeicInDir(photosDir);
      server.watcher.on('add', (filePath) => {
        if (filePath.startsWith(photosDir) && /\.heic$/i.test(filePath)) {
          convertHeicInDir(path.dirname(filePath));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [heicAutoConvertPlugin(), react()],
  build: {
    assetsInlineLimit: 0,
  },
});
