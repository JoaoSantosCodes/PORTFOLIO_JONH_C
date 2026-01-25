import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: process.env.NODE_ENV === 'production' ? '/PORTFOLIO_JONH_C/' : '/',
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Vendor chunks
          if (id.includes('node_modules')) {
            // React core
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) {
              return 'react-vendor';
            }
            // UI libraries
            if (id.includes('framer-motion') || id.includes('@tanstack/react-query')) {
              return 'ui-vendor';
            }
            // Editor (TipTap) - lazy loaded
            if (id.includes('@tiptap')) {
              return 'editor-vendor';
            }
            // Radix UI components - group commonly used together
            if (id.includes('@radix-ui')) {
              // Core primitives used frequently
              if (id.includes('react-dialog') || id.includes('react-dropdown-menu') || 
                  id.includes('react-select') || id.includes('react-tabs') || 
                  id.includes('react-tooltip') || id.includes('react-alert-dialog') ||
                  id.includes('react-popover') || id.includes('react-label') ||
                  id.includes('react-slot')) {
                return 'ui-components-core';
              }
              // Less frequently used components
              return 'ui-components-extended';
            }
            // Supabase
            if (id.includes('@supabase')) {
              return 'supabase-vendor';
            }
            // Sentry
            if (id.includes('@sentry')) {
              return 'sentry-vendor';
            }
            // Form libraries
            if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('zod')) {
              return 'form-vendor';
            }
            // Date utilities
            if (id.includes('date-fns') || id.includes('react-day-picker')) {
              return 'date-vendor';
            }
            // Chart library (if used)
            if (id.includes('recharts')) {
              return 'chart-vendor';
            }
            // Icons
            if (id.includes('lucide-react')) {
              return 'icons-vendor';
            }
            // Toast/Notifications
            if (id.includes('sonner')) {
              return 'toast-vendor';
            }
            // Theme management
            if (id.includes('next-themes')) {
              return 'theme-vendor';
            }
            // Utility libraries
            if (id.includes('clsx') || id.includes('tailwind-merge') || id.includes('class-variance-authority')) {
              return 'utils-vendor';
            }
            // Carousel
            if (id.includes('embla-carousel')) {
              return 'carousel-vendor';
            }
            // Command palette
            if (id.includes('cmdk')) {
              return 'command-vendor';
            }
            // Drawer/Sidebar
            if (id.includes('vaul')) {
              return 'drawer-vendor';
            }
            // Resizable panels
            if (id.includes('react-resizable-panels')) {
              return 'resizable-vendor';
            }
            // Input OTP
            if (id.includes('input-otp')) {
              return 'input-otp-vendor';
            }
            // Tailwind animations
            if (id.includes('tailwindcss-animate')) {
              return 'tailwind-animate-vendor';
            }
            // Other vendor code
            return 'vendor-misc';
          }
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
}));
