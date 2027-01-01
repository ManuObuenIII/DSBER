self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
const HOME = self.registration.scope, ICON = 'icon-192%20(1).png';
/* Notifications of the DSBER dashboard (chat messages), also when it is closed. The server sends them (src/push.js). */
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { }
  e.waitUntil(self.registration.showNotification(d.title || 'DSBER', { body: d.body || '', tag: d.room || 'dsber', renotify: true, icon: ICON, data: {} }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const c = l.find(x => x.url.indexOf(HOME) === 0); return c ? c.focus() : self.clients.openWindow(HOME); }));
});
