'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e502e1504d5d99d7928ffd6a30bde867",
"assets/AssetManifest.bin.json": "4d98eaa049c7caa03658710c9f80afe0",
"assets/AssetManifest.json": "b91fcaae39e9674a55ff0117fa0afb56",
"assets/assets/animations/blog_404.json": "e6c19ef08a6177ef666b9cfc12a7cb1b",
"assets/assets/animations/course_404.json": "29afd9f5e6adb5bd8c6a18df9df8ee43",
"assets/assets/animations/failure.json": "3c1d8c607e04e0a61ea0c59634772566",
"assets/assets/animations/general_404.json": "0537f90fcf02b565cbb912a1bdc7395f",
"assets/assets/animations/general_404_2.json": "a1c6c54d21dd3b2e9d4192a335ed722b",
"assets/assets/animations/moon.json": "9a7e216704976c90441f935ed7f172b4",
"assets/assets/animations/quiz_404.json": "84ae6ede1ca72c8f7faef58a99cb5544",
"assets/assets/animations/success.json": "0704245c8ae47ce74e58697f6c0b8e34",
"assets/assets/animations/sun.json": "fe3582be6d0a274be72d43c61bf56481",
"assets/assets/fonts/MyFlutterApp.ttf": "ca6f0a21239480eac178c735f5d7ed8b",
"assets/assets/images/deepseek.png": "8931f69a225e0ee0ef798c739e885ef0",
"assets/assets/images/folder1.png": "ef01723ee18cd52dbcfda6a920d79c64",
"assets/assets/images/folder2.png": "e3b14b4a3291280f88a6b0f39aa13682",
"assets/assets/images/folder3.png": "8eb656ee4829bbf6709a724b36def067",
"assets/assets/images/folder4.png": "ead0fdbd70e4dcd7775de84cf12c2f28",
"assets/assets/images/folder5.png": "0882a9fb39d061ba0b8b801aefc4a6f2",
"assets/assets/images/github.png": "b37b05a713d8eebcbb475119e587859b",
"assets/assets/images/grind_coin.png": "85f7ee2b9fce8e63ade2a93f03fa8675",
"assets/assets/images/hkirat_logo.png": "30eb14667fe4189986a0712b974bfee2",
"assets/assets/images/hkirat_logo2.png": "5dac3ecb6123ea0c450d9fba66aacb7e",
"assets/assets/images/linkedin.png": "75d2ca104a1903bc305fa6eed718012d",
"assets/assets/images/lock.png": "c0478484d62e521b6e482e29318332df",
"assets/assets/images/pdf.png": "9a85752042ae270b88114895b82da2c1",
"assets/assets/images/pdf2.png": "ba6aeaa157e942754234b4a531a85fec",
"assets/assets/images/quizlet.png": "5034170c90605124c40436ef737f279c",
"assets/assets/images/splash-logo.png": "e79b4052a17f5a15fff5fe65f554dc8f",
"assets/assets/images/twitter.png": "3e8e7ee8666a9f4e2946f39ff2f806e3",
"assets/assets/images/website.png": "a8a75d5811a3ae43b5dd20516a278612",
"assets/assets/images/x_logo.png": "1af850cb27cc180e3d5d53c9feebc6d2",
"assets/FontManifest.json": "95b2f1bafbddf4080110d24918ace6e3",
"assets/fonts/MaterialIcons-Regular.otf": "7f90b1a198f747c8c42e07ec03fd16f6",
"assets/NOTICES": "49981748dd198cc4fe35ee8ca96b8ed7",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "961abee8a087fa947d5a02c65436d518",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/markdown_editor_mobile_web/assets/screenshots/example_1.png": "b5dfc6f0f14b545a2da1309ebf557be2",
"assets/packages/syncfusion_flutter_pdfviewer/assets/fonts/RobotoMono-Regular.ttf": "5b04fdfec4c8c36e8ca574e40b7148bb",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/highlight.png": "2aecc31aaa39ad43c978f209962a985c",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/squiggly.png": "68960bf4e16479abb83841e54e1ae6f4",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/strikethrough.png": "72e2d23b4cdd8a9e5e9cadadf0f05a3f",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/underline.png": "59886133294dd6587b0beeac054b2ca3",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/highlight.png": "2fbda47037f7c99871891ca5e57e030b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/squiggly.png": "9894ce549037670d25d2c786036b810b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/strikethrough.png": "26f6729eee851adb4b598e3470e73983",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/underline.png": "a98ff6a28215341f764f96d627a5d0f5",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/youtube_player_flutter/assets/speedometer.webp": "50448630e948b5b3998ae5a5d112622b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "26eef3024dbc64886b7f48e1b6fb05cf",
"canvaskit/canvaskit.js.symbols": "efc2cd87d1ff6c586b7d4c7083063a40",
"canvaskit/canvaskit.wasm": "e7602c687313cfac5f495c5eac2fb324",
"canvaskit/chromium/canvaskit.js": "b7ba6d908089f706772b2007c37e6da4",
"canvaskit/chromium/canvaskit.js.symbols": "e115ddcfad5f5b98a90e389433606502",
"canvaskit/chromium/canvaskit.wasm": "ea5ab288728f7200f398f60089048b48",
"canvaskit/skwasm.js": "ac0f73826b925320a1e9b0d3fd7da61c",
"canvaskit/skwasm.js.symbols": "96263e00e3c9bd9cd878ead867c04f3c",
"canvaskit/skwasm.wasm": "828c26a0b1cc8eb1adacbdd0c5e8bcfa",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"firebase-messaging-sw.js": "54558ef746c6a3dadc71c163e4a423de",
"flutter.js": "4b2350e14c6650ba82871f60906437ea",
"flutter_bootstrap.js": "1fdd35ee53ba8dbca63fd6e04058892a",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "82dfedfded7a9ae5a01e159972860d91",
"/": "82dfedfded7a9ae5a01e159972860d91",
"main.dart.js": "753f52740315db235aa517a4373c9c6c",
"manifest.json": "17e597a9948f46deee5bfe3a1330de1a",
"splash/img/dark-1x.png": "5a9c18ff536defce5f9dbc20c20e38f3",
"splash/img/dark-2x.png": "5936ccd1001219dc32717416215ac4fa",
"splash/img/dark-3x.png": "ee3615fd893eb1d5ad0b35f1d623658d",
"splash/img/dark-4x.png": "a0f78e8aa242645fb039899aeb1a36d7",
"splash/img/light-1x.png": "5a9c18ff536defce5f9dbc20c20e38f3",
"splash/img/light-2x.png": "5936ccd1001219dc32717416215ac4fa",
"splash/img/light-3x.png": "ee3615fd893eb1d5ad0b35f1d623658d",
"splash/img/light-4x.png": "a0f78e8aa242645fb039899aeb1a36d7",
"version.json": "c12f64b14a1226c91866af5c0a28a26e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
