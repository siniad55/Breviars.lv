"use strict";

// Versija tiek ņemta no viena kopīga faila.
importScripts("js/version.js");

const ver = self.BREVIARS_VERSION;
const CACHE_NAME = "breviars-v" + ver;
const vs = "" + ver;

if (!ver) {
  throw new Error("BREVIARS_VERSION nav definēts.");
}

// Faili, kas tiek saglabāti offline lietošanai.
const urlsToCache = [
	"./",
	"index.html",
	"credit.html",
	"copyright.html",
	"manifest.json",
	"favicon.ico",

  // Kopīgie vadības faili
	"js/version.js",
	"js/app-loader.js?v=" + vs,
	"js/pwa-controller.js?v=" + vs,

  // CSS ar versiju
	"css/calendar.css?v=" + vs,
	"css/style.css?v=" + vs,

  // Galvenie Breviāra JS faili ar versiju
	"js/himnas.js?v=" + vs,
	"js/himnasLatin.js?v=" + vs,
	"js/template_liturgy.js?v=" + vs,
	"js/script.js?v=" + vs,
	"js/pieminasdienas.js?v=" + vs,
	"js/standartabloki.js?v=" + vs,
	"js/komplet.js?v=" + vs,
	"js/lugsana_pll_sv.js?v=" + vs,
	"js/psalmi.js?v=" + vs,
	"js/parastais.js?v=" + vs,
	"js/festum.js?v=" + vs,
	"js/officium.js?v=" + vs,
	"js/officium_advents.js?v=" + vs,
	"js/officium_ziemassvetki.js?v=" + vs,
	"js/advents.js?v=" + vs,
	"js/ziemassvetki.js?v=" + vs,
	"js/gavenis.js?v=" + vs,
	"js/lieldienas.js?v=" + vs,
	"js/tools.js?v=" + vs,
	"js/liturgiskaisgads.js?v=" + vs,
	"js/calendar.js?v=" + vs,

  // Attēli un fonti
	"img/Cloth_BG.png",
	"img/Cube-loading.svg",
	"img/Lacing.png",
	"img/Logo_Gold_200.png",
	"src/EBGaramond12-Regular.ttf"
];

// Visi sagatavotie faili pieder vienai konkrētai versijai.
const appUrls = new Set(urlsToCache.map(function (path) {
  return new URL(path, self.registration.scope).href;
}));
const homeUrl = new URL("./", self.registration.scope);
const indexUrl = new URL("index.html", self.registration.scope);

// Pārlūka Service Worker atjauninājuma pārbaude notiek atsevišķi
// no lapas failu ielādes (updateViaCache: "none").
// Install – saglabājam aplikācijas pamata failus cache.
// Šeit neliekam automātisku self.skipWaiting(),
// jo atjaunošanu kontrolē poga “Atjaunot!” no pwa-controller.js.
self.addEventListener("install", function (event) {
  console.log("Service worker installing:", CACHE_NAME);

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        // Jaunā versija tiek sagatavota fonā, nepārrakstot aktīvo cache.
        // Nelietojam novecojušas HTTP cache kopijas instalācijas laikā.
        return cache.addAll(urlsToCache.map(function (path) {
          return new Request(new URL(path, self.registration.scope), {
            cache: "reload"
          });
        })).then(async function () {
          const cachedVersion = await cache.match(
            new URL("js/version.js", self.registration.scope).href
          );
          const versionText = cachedVersion && await cachedVersion.text();
          const match = versionText && versionText.match(
            /BREVIARS_VERSION\s*=\s*["']([^"']+)["']/
          );
          if (!match || match[1] !== ver) {
            throw new Error("Instalācijas laikā mainījusies lietotnes versija.");
          }
        });
      })
      .then(function () {
        console.log("App shell cached:", CACHE_NAME);
        // Jauna versija paliek waiting līdz lietotājs apstiprina atjauninājumu.
      })
      .catch(function (error) {
        console.error("Failed to cache app shell:", error);
        throw error;
      })
  );
});

// Ziņa no pwa-controller.js.
// Kad lietotājs nospiež “Atjaunot!”, jaunais service worker aktivizējas.
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    console.log("SKIP_WAITING received.");
    event.waitUntil(self.skipWaiting());
  }
});

// Activate – dzēšam vecās cache versijas un pārņemam klientus.
self.addEventListener("activate", function (event) {
  console.log("Service worker activating:", CACHE_NAME);

  event.waitUntil(
    caches.keys()
      .then(function (cacheNames) {
        return Promise.all(
          cacheNames.map(function (cacheName) {
            if (cacheName.startsWith("breviars-v") && cacheName !== CACHE_NAME) {
              console.log("Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }

            return Promise.resolve();
          })
        );
      })
      .then(function () {
        console.log("Service worker activated:", CACHE_NAME);
        return self.clients.claim();
      })
  );
});

// Aktīvās versijas HTML, JS, CSS un pārējie sagatavotie faili
// vienmēr tiek ņemti no aktīvās versijas cache.
// Jaunais Service Worker savus failus gatavo atsevišķi.
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Sākumlapa ar vai bez query parametriem izmanto to pašu HTML.
  // Piemēram, datuma parametrs saglabājas pašas lapas URL.
  if (event.request.mode === "navigate" &&
      (url.pathname === homeUrl.pathname || url.pathname === indexUrl.pathname)) {
    event.respondWith(fromAppCache(indexUrl.href));
    return;
  }

  if (appUrls.has(url.href)) {
    event.respondWith(fromAppCache(url.href));
    return;
  }

  // Atjauninājuma pārbaudi un citus nesagatavotus resursus
  // atstājam pārlūka parastajai tīkla/HTTP cache apstrādei.
});

// Neaizvietojam aktīvās versijas failus ar cita laidiena failiem
// no servera, ja kāds sagatavotais fails vairs nav pieejams.
async function fromAppCache(url) {
  try {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(url);
    if (response) return response;
    console.warn("Aktīvās versijas cache trūkst faila:", url);
  } catch (error) {
    console.warn("Neizdevās nolasīt aktīvās versijas cache:", error);
  }
  return new Response("Resurss nav pieejams. Atjaunini lietotni.", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
