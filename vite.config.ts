import path from 'path';
import { defineConfig } from 'vite';


export default defineConfig({
  server: {
    port: 3000,
    host: '127.0.0.1',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        ig: path.resolve(__dirname, 'ig.html'),
        disposableSoftware: path.resolve(__dirname, 'software-de-usar-y-tirar.html'),
        planificar: path.resolve(__dirname, 'planificar-para-ejecutar.html'),
        humanWork: path.resolve(__dirname, 'trabajo-humano-ia-manos.html'),
        reflexiones: path.resolve(__dirname, 'reflexiones.html'),
        montana: path.resolve(__dirname, 'montana.html'),
        starterKit: path.resolve(__dirname, 'starter-kit.html'),
        recursos: path.resolve(__dirname, 'recursos.html'),
        lab: path.resolve(__dirname, 'lab.html'),
        presentacion: path.resolve(__dirname, 'presentacion.html'),
        vip: path.resolve(__dirname, 'vip.html'),
      },
    },
  },
});
