self.addEventListener('push', event => {
  let payload;
  try { payload = event.data.json(); } catch { return; }
  if (!payload.data || !['advisor-message', 'virtual-connect', 'jen-admin-review'].includes(payload.data.kind)) return;
  const isConnectRequest = payload.data.kind === 'virtual-connect';
  const isAdminReview = payload.data.kind === 'jen-admin-review';
  event.waitUntil(self.registration.showNotification('Vidyunnati', {
    body: isConnectRequest ? `${payload.data.userName || 'A learner'} wants to connect` : isAdminReview ? 'Jen could not answer a learner. Please review the chat.' : 'You have a new message in your inbox.',
    tag: isConnectRequest ? 'vidyunnati-virtual-connect' : (payload.data.conversationId || 'vidyunnati-message'),
    data: { url: new URL(isConnectRequest ? './#/dashboard' : './#/messages', self.registration.scope).href }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data?.url || new URL('./#/dashboard', self.registration.scope).href));
});
