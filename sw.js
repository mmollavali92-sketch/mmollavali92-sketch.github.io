/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-8d0d8005'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "d7aa661021cdd8795b2540d338f69605"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b356c8a77ad9bfaf80ca99a6e7341f8f"
  }, {
    "url": "pwa-192x192.png",
    "revision": "f592402ca9478c0b767f550f05b77963"
  }, {
    "url": "index.html",
    "revision": "cc033df5ae98f5418d7bbc059ff8c898"
  }, {
    "url": "icon.svg",
    "revision": "fe33fadb715eedb0ea4d77e86c40283d"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b8a79c7cc30beed0f8fd223aa074a289"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/staticDemoApi-B86_LLsJ.js",
    "revision": null
  }, {
    "url": "assets/index-Dtg9hF-P.js",
    "revision": null
  }, {
    "url": "assets/index-DIY4RiAS.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b8a79c7cc30beed0f8fd223aa074a289"
  }, {
    "url": "icon.svg",
    "revision": "fe33fadb715eedb0ea4d77e86c40283d"
  }, {
    "url": "pwa-192x192.png",
    "revision": "f592402ca9478c0b767f550f05b77963"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b356c8a77ad9bfaf80ca99a6e7341f8f"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "d7aa661021cdd8795b2540d338f69605"
  }, {
    "url": "manifest.webmanifest",
    "revision": "d0101930c425bee7d93db486b176c917"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/\/api\/(lessons|public\/categories|public\/plans)/i, new workbox.NetworkFirst({
    "cacheName": "rahyar-educational-content",
    "networkTimeoutSeconds": 4,
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 60,
      maxAgeSeconds: 604800
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "rahyar-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 12,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
