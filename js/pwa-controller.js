(function () {
  "use strict";
  
  if (location.protocol === "file:") {
    return;
  }

  const APP_VERSION = self.BREVIARS_VERSION || "unknown";

  if (!("serviceWorker" in navigator)) {
    console.log("Service Worker netiek atbalstīts šajā pārlūkā.");
    return;
  }

  let deferredPrompt = null;
  let refreshing = false;
  let waitingWorker = null;
  let swRegistration = null;

  window.addEventListener("load", function () {
    registerServiceWorker();
    setupInstallPrompt();

    console.log("Breviāra PWA kontrolieris palaists. Versija:", APP_VERSION);
  });

  function registerServiceWorker() {
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (refreshing) return;

      refreshing = true;

      console.log("Jaunais Service Worker pārņēma lapu. Pārlādējam...");
      setTimeout(function () { window.location.reload(); }, 100);
    });

	navigator.serviceWorker.register("service-worker.js", {
	  scope: "./",
	  updateViaCache: "none"
	})

    .then(function (registration) {
      swRegistration = registration;

      console.log("Service Worker reģistrēts ar scope:", registration.scope);

      // Ja service worker jau gaida aktivizāciju,
      // piemēram, lietotājs iepriekš neatjaunināja lapu.
      if (registration.waiting && navigator.serviceWorker.controller) {
        waitingWorker = registration.waiting;
        showUpdateNotification();
      }

      function watchInstallingWorker() {
        const installingWorker = registration.installing;
        if (!installingWorker) return;

        console.log("Atrasts jauns Service Worker.");

        function handleStateChange() {
          if (installingWorker.state !== "installed") return;
          if (navigator.serviceWorker.controller) {
            waitingWorker = registration.waiting || installingWorker;
            console.log("Pieejama jaunāka versija.");
            showUpdateNotification();
          } else {
            console.log("Saturs saglabāts darbībai bez interneta.");
          }
        }

        installingWorker.addEventListener("statechange", handleStateChange);
        handleStateChange();
      }

      registration.addEventListener("updatefound", watchInstallingWorker);
      // Reģistrācijas Promise var izpildīties pēc updatefound.
      watchInstallingWorker();

      const MIN_CHECK_INTERVAL = 15 * 60 * 1000;
      const CHECK_INTERVAL = 60 * 60 * 1000;

      let lastUpdateCheck = 0;
      let checkingForUpdates = false;

      function checkForUpdates() {
        if (!swRegistration || !navigator.onLine || checkingForUpdates ||
            swRegistration.installing) return;

        const now = Date.now();
        if (now - lastUpdateCheck < MIN_CHECK_INTERVAL) return;

        lastUpdateCheck = now;
        checkingForUpdates = true;

        swRegistration.update()
          .catch(function (error) {
            console.warn("Neizdevās pārbaudīt PWA atjauninājumus:", error);
          })
          .finally(function () {
            checkingForUpdates = false;
          });
      }

      // Atverot aplikāciju.
      checkForUpdates();

      // Reizi stundā, kamēr aplikācija ir redzama.
      setInterval(function () {
        if (document.visibilityState === "visible") {
          checkForUpdates();
        }
      }, CHECK_INTERVAL);

      // Atgriežoties no fona, ja pagājušas vismaz 15 minūtes.
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") {
          checkForUpdates();
        }
      });
    })
    .catch(function (error) {
      console.error("Service Worker reģistrācija neizdevās:", error);
    });
  }

  function showUpdateNotification() {
    if (document.getElementById("sw-update-notification")) return;

    const notification = document.createElement("div");
    notification.id = "sw-update-notification";

    notification.innerHTML =
      '<div style="' +
        'position: fixed;' +
        'top: 0;' +
        'left: 0;' +
        'width: 100%;' +
        'background: #fff;' +
        'color: #000;' +
        'padding: 10px;' +
        'text-align: center;' +
        'box-shadow: 0 2px 5px rgba(0,0,0,0.3);' +
        'z-index: 10000;' +
        'font-family: inherit;' +
      '">' +
        '<strong>Pieejama jaunāka versija.</strong> ' +
        '<button id="sw-update-button" class="reload" style="' +
          'margin-left: 8px;' +
          'padding: 6px 12px;' +
          'cursor: pointer;' +
        '">' +
          ' 🙏 ' +
        '</button>' +
      '</div>'; //Dievs, svētī svētceļniekus!

    document.body.appendChild(notification);

    const updateButton = document.getElementById("sw-update-button");

    if (!updateButton) return;

    updateButton.addEventListener("click", function () {
      applyServiceWorkerUpdate();
    });
  }

  function applyServiceWorkerUpdate() {
    // Izvēlamies aktuālo waiting worker, ja pa šo laiku
    // fonā sagatavota vēl jaunāka versija.
    const worker = (swRegistration && swRegistration.waiting) ||
      (waitingWorker && waitingWorker.state === "installed" ? waitingWorker : null);

    if (worker) {
      console.log("Sūtām SKIP_WAITING jaunajam Service Worker.");
      worker.postMessage({ type: "SKIP_WAITING" });
      return;
    }

    // Rezerves variants.
    console.log("Waiting worker nav atrasts. Pārlādējam lapu.");
    window.location.reload();
  }

  function setupInstallPrompt() {
    const installButton = document.getElementById("install-button");

    if (!installButton) {
      console.warn("Instalēšanas poga #install-button nav atrasta.");
      return;
    }

    // Ja aplikācija jau palaista kā instalēta PWA, pogu nerādām.
    if (window.matchMedia("(display-mode: standalone)").matches) {
      hideInstallButton();
    }

    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();

      deferredPrompt = event;

      console.log("PWA instalēšanas piedāvājums ir pieejams.");
      showInstallButton();
    });

    window.addEventListener("appinstalled", function () {
      console.log("PWA aplikācija instalēta.");

      deferredPrompt = null;
      hideInstallButton();
    });

    installButton.addEventListener("click", function () {
      installApp();
    });
  }

  function installApp() {
    if (!deferredPrompt) {
      console.log("Instalēšanas piedāvājums pašlaik nav pieejams.");
      return;
    }

    hideInstallButton();

    deferredPrompt.prompt();

    deferredPrompt.userChoice
      .then(function (choiceResult) {
        if (choiceResult.outcome === "accepted") {
          console.log("Lietotājs piekrita instalēt aplikāciju.");
        } else {
          console.log("Lietotājs noraidīja instalēšanu.");
        }

        deferredPrompt = null;
      })
      .catch(function (error) {
        console.error("Kļūda instalēšanas dialogā:", error);
        deferredPrompt = null;
      });
  }

  function showInstallButton() {
    const installButton = document.getElementById("install-button");

    if (installButton) {
      installButton.style.display = "block";
    }
  }

  function hideInstallButton() {
    const installButton = document.getElementById("install-button");

    if (installButton) {
      installButton.style.display = "none";
    }
  }
})();