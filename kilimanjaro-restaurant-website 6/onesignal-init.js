/* OneSignal Web SDK v16 setup. Add your App ID in config.js first. */
(function () {
  const appId = window.KILIMANJARO_CONFIG?.oneSignalAppId;
  window.KILIMANJARO_PUSH_READY = false;
  window.KILIMANJARO_PUSH_ERROR = "";
  if (!appId) {
    window.KILIMANJARO_PUSH_ERROR = "OneSignal is not configured yet. Add the OneSignal App ID in config.js.";
    return;
  }
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async function (OneSignal) {
    try {
      await OneSignal.init({ appId });
      // Every offer notification opens the Offers & Specials page. Include
      // additionalData.offerId in a campaign to highlight one specific offer.
      OneSignal.Notifications.addEventListener("click", event => {
        const offerId = event?.notification?.additionalData?.offerId;
        const destination = offerId
          ? `offers.html?offer=${encodeURIComponent(offerId)}`
          : "offers.html";
        window.location.assign(new URL(destination, window.location.href).href);
      });
      window.KILIMANJARO_ONESIGNAL = OneSignal;
      window.KILIMANJARO_PUSH_READY = true;
      window.dispatchEvent(new Event("kilimanjaro-onesignal-ready"));
    } catch (error) {
      console.error("OneSignal initialization failed:", error);
      window.KILIMANJARO_PUSH_ERROR = "Notifications could not be initialized. Please try again later.";
    }
  });
})();
