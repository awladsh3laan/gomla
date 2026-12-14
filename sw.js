/* ============================================================
 * أولاد شعلان — Progressive Web App Service Worker
 * الإصدار: 1.0 | 2026-12-14
 * النطاق: /gomla/ (GitHub Pages)
 *
 * هذا الملف يوفر تخزين غلاف التطبيق والملفات الثابتة فقط.
 * لا يخزن طلبات Firebase أو بيانات المستخدم أو استجابات API.
 * لا يمثل تنفيذًا لنظام الطلبات Offline أو مزامنة IndexedDB.
 * ============================================================ */

const SW_VERSION = 'gomla-pwa-v1';
const APP_SCOPE = '/gomla/';
const STATIC_CACHE = SW_VERSION + '-static';
const SHELL_CACHE = SW_VERSION + '-shell';

const CORE_ASSETS = [
  '/gomla/',
  '/gomla/index.html',
  '/gomla/assets/css/style.css',
  '/gomla/assets/js/main.js',
  '/gomla/assets/images/favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith('gomla-pwa-') &&
        key !== STATIC_CACHE && key !== SHELL_CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isAppStaticAsset(url) {
  if (url.origin !== self.location.origin) return false;
  if (!url.pathname.startsWith(APP_SCOPE)) return false;

  // لا تخزن إعدادات Firebase أو أي endpoint تشغيلي.
  if (/firebase-config|firestore|identitytoolkit|cloudfunctions|workers\.dev/i.test(url.href)) {
    return false;
  }

  return /\.(?:css|js|png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(APP_SCOPE)) return;

  // الملفات الثابتة: Cache First مع تحديث النسخة في الخلفية عند غيابها.
  if (isAppStaticAsset(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;

      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        cache.put(request, response.clone());
      }
      return response;
    })());
    return;
  }

  // صفحات HTML: Network First. عند انقطاع الشبكة نعرض الصفحة الرئيسية المخزنة
  // بدل إظهار صفحة قديمة من لوحة حساسة أو صفحة بيانات مستخدم.
  if (request.mode === 'navigate' || /\.html$/i.test(url.pathname) || url.pathname === APP_SCOPE) {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch (error) {
        const cache = await caches.open(SHELL_CACHE);
        const fallback = await cache.match(APP_SCOPE) || await cache.match(APP_SCOPE + 'index.html');
        if (fallback) return fallback;
        throw error;
      }
    })());
  }
});
