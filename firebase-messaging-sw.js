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

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "⛳ Novidade no Taqq";
  const options = {
    body: (payload.notification && payload.notification.body) || "Abra o Taqq para ver.",
    icon: "icon.svg",
    badge: "icon.svg"
  };
  self.registration.showNotification(title, options);
});
