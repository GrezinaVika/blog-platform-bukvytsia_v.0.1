// ============================================
// БУКВИЦА - Главный файл приложения
// ============================================

import { BlogPlatform } from './lib/blog-platform.js';

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');
  if (root) {
    const app = new BlogPlatform(root);
    app.init();
  }
});

