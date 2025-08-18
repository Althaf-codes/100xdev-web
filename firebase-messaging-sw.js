// // This file should not use import, instead use importScripts to load Firebase SDKs

// // Firebase service worker setup
// importScripts('https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js');
// importScripts('https://www.gstatic.com/firebasejs/10.4.0/firebase-messaging.js');

// // Firebase config (same as in index.html)
// const firebaseConfig = {
//     apiKey:"AIzaSyCXSnql1hY-P119FkG9qU6-icYEhJrsu94",
//     authDomain:  "hkirat100x.firebaseapp.com",
//     projectId:  "hkirat100x",
//     messagingSenderId: "89319698328",
//     appId: "1:89319698328:web:f5b008382287e4d30545ed",
//     measurementId: "G-E593DDK2SQ",
//     vapidKey: "BPLbDSjchDsGpTYsUtomXQ9AcoWAkDZ9wL4TWCL1gPVTnQu56GeMLT4lQ8lVTYwZD0OeqAYTv3XkJjZ7Sr2sXos" 
// };

// // Initialize Firebase
// firebase.initializeApp(firebaseConfig);

// // Retrieve an instance of Firebase Messaging
// const messaging = firebase.messaging();

// // Handle background messages
// self.addEventListener('push', function(event) {
//   const payload = event.data.json();
//   console.log('Push notification received:', payload);

//   // Customize the notification here
//   const notificationOptions = {
//     body: payload.notification.body,
//     icon: payload.notification.icon,
//     badge: payload.notification.badge
//   };

//   event.waitUntil(
//     self.registration.showNotification(payload.notification.title, notificationOptions)
//   );
// });

// // Handle notification clicks (optional)
// self.addEventListener('notificationclick', function(event) {
//   event.notification.close();
//   // Add any custom behavior when notification is clicked
// });

// // // importScripts(`https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js`);
// // // importScripts(`https://www.gstatic.com/firebasejs/10.7.2/firebase-messaging.js`);
// // // importScripts('https://www.gstatic.com/firebasejs/11.2.0/firebase-analytics.js');

// // importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-app.js");
// //  importScripts("https://www.gstatic.com/firebasejs/8.2.0/firebase-messaging-compat.js");


// // firebase.initializeApp({
// //   apiKey:"AIzaSyCXSnql1hY-P119FkG9qU6-icYEhJrsu94",
// //   authDomain:  "hkirat100x.firebaseapp.com",
// //   projectId:  "hkirat100x",
// //   messagingSenderId: "89319698328",
// //   appId: "1:89319698328:web:f5b008382287e4d30545ed",
// //   measurementId: "G-E593DDK2SQ"

// // });

// // const messaging = firebase.messaging();

// // // Handle background notifications
// // messaging.onBackgroundMessage(function(payload) {
// //   console.log('[firebase-messaging-sw.js] Received background message in index.html', payload);
// //   const notificationTitle = payload.notification.title;
// //   const notificationOptions = {
// //     body: payload.notification.body,
// //     icon: payload.notification.icon
// //   };

// //   self.registration.showNotification(notificationTitle, notificationOptions);
// // });
