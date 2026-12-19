importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDrezRxbIoZdprFkBW7LNKCWPTVziKvVec",
  authDomain: "taqq-fdb58.firebaseapp.com",
  projectId: "taqq-fdb58",
  storageBucket: "taqq-fdb58.firebasestorage.app",
  messagingSenderId: "1004739300999",
  appId: "1:1004739300999:web:b671a47937c6b79c1df222"
});

const messaging = firebase.messaging();

// Trata o clique na notificação (Android e iPhone)
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const notifData = event.notification.data || {};
  const fcmData = (notifData.FCM_MSG && notifData.FCM_MSG.data) || notifData;
  const groupId = fcmData.groupId || "";

  const baseUrl = self.registration.scope;
  const targetUrl = groupId
    ? `${baseUrl}?openGroup=${encodeURIComponent(groupId)}`
    : baseUrl;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith(baseUrl) && "focus" in client) {
          return client.focus().then((focused) => {
            if (groupId && focused) {
              focused.postMessage({ type: "OPEN_GROUP", groupId });
            }
          });
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
