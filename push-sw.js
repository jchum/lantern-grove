/*
 * Reminders (B16), inside the app's service worker. The small service sends
 * the line itself, in the spirit's voice; a tap opens the grove, or brings
 * it forward if it is already open.
 */
self.addEventListener('push', (event) => {
  let line = '';
  try {
    line = event.data ? event.data.json().line : '';
  } catch {
    line = event.data ? event.data.text() : '';
  }
  if (!line) return;
  event.waitUntil(self.registration.showNotification('Lantern Grove', {
    body: line,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: 'lantern-grove-reminder',
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const here = open.find((client) => client.url.startsWith(self.registration.scope));
    if (here) return here.focus();
    return self.clients.openWindow(self.registration.scope);
  })());
});
