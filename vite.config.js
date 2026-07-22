import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createReadStream, existsSync, cpSync, mkdirSync } from 'node:fs';
import { join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const videoSrc = join(__dirname, 'src/assets/videos');
const videoDist = join(__dirname, 'dist/videos');

function serveVideos(rootDir) {
  return (req, res, next) => {
    const rel = decodeURIComponent(req.url.split('?')[0].replace(/^\//, ''));
    const filePath = normalize(join(rootDir, rel));

    if (!filePath.startsWith(normalize(rootDir))) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }

    if (!existsSync(filePath)) {
      next();
      return;
    }

    res.setHeader('Content-Type', 'video/x-matroska');
    createReadStream(filePath).pipe(res);
  };
}

function localVideosPlugin() {
  return {
    name: 'local-videos',
    configureServer(server) {
      server.middlewares.use('/videos', serveVideos(videoSrc));
    },
    closeBundle() {
      mkdirSync(videoDist, { recursive: true });
      cpSync(videoSrc, videoDist, { recursive: true });
    },
    configurePreviewServer(server) {
      server.middlewares.use('/videos', serveVideos(videoDist));
    },
  };
}

export default defineConfig({
  plugins: [react(), localVideosPlugin()],
  server: {
    watch: {
      ignored: ['**/src/assets/videos/**'],
    },
  },
});
