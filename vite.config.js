
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Set the project root to the current directory '.'
  // This tells Vite to look for index.html here, not in a 'src' subfolder.
  root: '.', 
  build: {
    outDir: 'dist', // Specifies the output directory for the build
  },
  server: {
    // Optional: Configure server port if needed
    // port: 3000, 
  }
});
