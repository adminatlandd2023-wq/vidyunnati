self.addEventListener('push', event => {
  let payload;
  try { payload = event.data.json(); } catch { return; }
  if (!payload.data || payload.data.kind !== 'advisor-message') return;
  event.waitUntil(self.registration.showNotification('Vidyunnati', {
    body: 'You have a new message in your inbox.',
    tag: payload.data.conversationId || 'vidyunnati-message',
    data: { url: new URL('./#/messages', self.registration.scope).href }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(new URL('./#/messages', self.registration.scope).href));
});
