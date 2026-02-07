import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react'; // Add this import
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGemoji from 'remark-gemoji'

import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  // React belongs here so Astro can find the renderer
  integrations: [react(), expressiveCode()], 
  
  markdown: {
    remarkPlugins: [remarkGemoji, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});