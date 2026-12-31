/* hors ligne : photos déjà vues et dernières annonces */
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
if(u.origin===location.origin&&u.pathname==="/maj.js"){e.respondWith(caches.open("lome-donnees").then(function(c){return fetch(r).then(function(x){if(x.ok)c.put("maj",x.clone());return x}).catch(function(){return c.match("maj").then(function(m){return m||Response.error()})})}));return}
if(u.hostname==="script.google.com"&&u.searchParams.get("action")==="public"){e.respondWith(caches.open("lome-donnees").then(function(c){return fetch(r).then(function(x){if(x.ok)c.put("annonces",x.clone());return x}).catch(function(){return c.match("annonces").then(function(m){return m||Response.error()})})}));return}
if(u.hostname==="lh3.googleusercontent.com"||(u.origin===location.origin&&/\.(jpe?g|png|webp)$/i.test(u.pathname))){e.respondWith(caches.open("lome-photos").then(function(c){return c.match(r.url).then(function(m){return m||fetch(r.url,{mode:"cors",credentials:"omit"}).then(function(x){if(x.ok){c.put(r.url,x.clone());c.keys().then(function(k){if(k.length>150)c.delete(k[0])})}return x}).catch(function(){return fetch(r)})})}))}});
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
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "c40617deae5bd700cc537655db664728"
  }, {
    "url": "pwa-512x512.png",
    "revision": "c40617deae5bd700cc537655db664728"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a90906d56caf488a20a7b2c7a58960f1"
  }, {
    "url": "logo-lome-logement.png",
    "revision": "fb70a04d8d77e6f0a090f4f398b2cbc3"
  }, {
    "url": "a-propos.html",
    "revision": "bdb47ef237f01c46e6998f3b49e6e9fd"
  }, {
    "url": "guide-locataire.html",
    "revision": "cbe1fbbf1cede2929ebbf98ab5b6cb40"
  }, {
    "url": "guide-agent.html",
    "revision": "1240f32a8b8ae8f1978656162a1712e4"
  }, {
    "url": "conditions.html",
    "revision": "5356850b548df5db890f7966ee6fee53"
  }, {
    "url": "confidentialite.html",
    "revision": "31e366839914b78a98a075ffd9ea5844"
  }, {
    "url": "suppression-donnees.html",
    "revision": "072f5db5493357171093e5e90627c6bc"
  }, {
    "url": "faq.html",
    "revision": "89e75c84f0b95ed159b27692002720c3"
  }, {
    "url": "contact.html",
    "revision": "f20ecc4cf7a31f13c1bd402acfd6bcfb"
  }, {
    "url": "favicon-48x48.png",
    "revision": "3e2d792d7d15fbc33bab9ffe99710f04"
  }, {
    "url": "favicon-96x96.png",
    "revision": "adecb6f113e48b6bcd568a09b411af7e"
  }, {
    "url": "favicon-192x192.png",
    "revision": "b35db618bd2a11d99049dedf9f325793"
  }, {
    "url": "nav-fix.js",
    "revision": "1a8cc07008708354249e0b9ac5734eac"
  }, {
    "url": "index.html",
    "revision": "fed161702f27a93f43e7854caa7c0f4f"
  },{url:"conseils.js",revision:"9a6b8656a31a7ae05169f8ed49e2da5e"},{url:"contacts.js",revision:"b5564b8e879acad5d53d8bbc1e7edb91"}, {
    "url": "index-LLP34.css",
    "revision": "2d847606a809b3d19f8b3e93933dcb22"
  }, {
    "url": "index-V54lome.js",
    "revision": "4c2adfcd7d213c7b2693d0cf8b79e592"
  }, {
    "url": "favicon.ico",
    "revision": "afeb3fafff32b07499ad39cab88182e2"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "026a4a1fc32bce801df4c56a5d987dcf"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "026a4a1fc32bce801df4c56a5d987dcf"
  }, {
    "url": "favicon.ico",
    "revision": "afeb3fafff32b07499ad39cab88182e2"
  }, {
    "url": "logo-lome-logement.png",
    "revision": "fb70a04d8d77e6f0a090f4f398b2cbc3"
  }, {
    "url": "pwa-192x192.png",
    "revision": "a90906d56caf488a20a7b2c7a58960f1"
  }, {
    "url": "pwa-512x512.png",
    "revision": "c40617deae5bd700cc537655db664728"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "c40617deae5bd700cc537655db664728"
  }, {
    "url": "robots.txt",
    "revision": "740bcf1e48fdf438e7e8678fbf5a8cd7"
  }, {
    "url": "sitemap.xml",
    "revision": "6ddd9c2abbc5b21a7aa58f16ce08ab23"
  }, {
    "url": "manifest.webmanifest",
    "revision": "c89cc1c102fbb73d58ef07856bc046f7"
  }, {
    "url": "location-appartement-lome.html",
      "revision": "018be66a6bd52f7c78124fb5b5fc8682"
    },
    {
      "url": "maison-a-louer-lome.html",
      "revision": "60415d638b152f4b2ea170b92107fff0"
    },
    {
      "url": "studio-a-louer-lome.html",
      "revision": "a5975aea3afbcc065531b87abdc591f0"
    },
    {
      "url": "villa-a-louer-lome.html",
      "revision": "4275a4f5807213ce3f04334b0882e061"
    },
    {
      "url": "terrain-a-vendre-lome.html",
      "revision": "370919d161706e82150d4f3b64e7df1c"
    },
    {
      "url": "maison-a-vendre-lome.html",
      "revision": "2d03c6db4b3aa18acf7eef061f0b2f53"
    },
    {
      "url": "location-logement-lome.html",
      "revision": "1ec2b83ddda5dfef6da1516a74420487"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {denylist: [/^\/(a-propos|faq|guide-locataire|guide-agent|contact|conditions|confidentialite|suppression-donnees|espace-pro|location-appartement-lome|maison-a-louer-lome|studio-a-louer-lome|villa-a-louer-lome|terrain-a-vendre-lome|maison-a-vendre-lome|location-logement-lome)(\.html)?$/]}));

}));
