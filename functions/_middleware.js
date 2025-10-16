// Cloudflare Pages middleware for proper routing
export function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  
  // Handle static assets
  if (url.pathname.startsWith('/_next/') || 
      url.pathname.startsWith('/assets/') ||
      url.pathname.endsWith('.css') ||
      url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.jpg') ||
      url.pathname.endsWith('.jpeg') ||
      url.pathname.endsWith('.gif') ||
      url.pathname.endsWith('.svg') ||
      url.pathname.endsWith('.ico') ||
      url.pathname.endsWith('.woff') ||
      url.pathname.endsWith('.woff2') ||
      url.pathname.endsWith('.ttf') ||
      url.pathname.endsWith('.otf') ||
      url.pathname.endsWith('.mp4') ||
      url.pathname.endsWith('.webm')) {
    return next();
  }
  
  // Handle SPA routing - serve index.html for all other routes
  return next();
}
