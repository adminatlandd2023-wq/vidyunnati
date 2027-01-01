self.addEventListener('push', event => {
  let payload;
  try { payload = event.data.json(); } catch { return; }
  if (!payload.data || !['advisor-message', 'virtual-connect', 'jen-admin-review', 'lesson-digest'].includes(payload.data.kind)) return;
  const isConnectRequest = payload.data.kind === 'virtual-connect';
  const isAdminReview = payload.data.kind === 'jen-admin-review';
  const isLesson = payload.data.kind === 'lesson-digest';
  event.waitUntil(self.registration.showNotification('Vidyunnati', {
    body: isLesson ? payload.data.body || 'A new lesson is ready.' : isConnectRequest ? `${payload.data.userName || 'A learner'} wants to connect` : isAdminReview ? 'Jen could not answer a learner. Please review the chat.' : 'You have a new message in your inbox.',
    tag: isLesson ? `vidyunnati-lesson-${payload.data.lessonId}` : isConnectRequest ? 'vidyunnati-virtual-connect' : (payload.data.conversationId || 'vidyunnati-message'),
    data: { url: isLesson ? new URL(`./#/courses/${payload.data.courseId}/${payload.data.moduleId}/${payload.data.lessonId}`, self.registration.scope).href : new URL(isConnectRequest ? './#/dashboard' : './#/messages', self.registration.scope).href }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data?.url || new URL('./#/dashboard', self.registration.scope).href));
});
