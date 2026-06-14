import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import laravel from 'laravel-vite-plugin'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
        TanStackRouterVite({
            routesDirectory: './resources/js/src/routes',
            generatedRouteTree: './resources/js/src/routeTree.gen.ts',
        }),
        laravel({
            input: [
                'resources/js/app.jsx',
                'resources/js/main.tsx'
            ],
            refresh: true,
        }),
        react(),
        tailwindcss(),
],
  resolve: {
    alias: {
      '@/Components': path.resolve(__dirname, './resources/js/Components'),
      '@/Layouts': path.resolve(__dirname, './resources/js/Layouts'),
      '@/Pages': path.resolve(__dirname, './resources/js/Pages'),
      '@': path.resolve(__dirname, './resources/js/src'),
    },
  },
})