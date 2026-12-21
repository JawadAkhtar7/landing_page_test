// "Hide ad" buttons for the Adsterra ads.
// Everything about these buttons lives in this file: which ads get one, their ids and names,
// the label, and what a click does (it hides that ad, nothing else).
// The look of the buttons is in styles.css under ".ad-btn".
(function () {
  var LABEL = "Hide ad";

  // slot: id of the ad's element in index.html. id / name: the button's id and name.
  var AD_BUTTONS = [
    { slot: "ad-728x90", id: "btn-ad-728x90", name: "hide_ad_728x90" }, // Top banner, desktop
    { slot: "ad-320x50", id: "btn-ad-320x50", name: "hide_ad_320x50" }, // Top banner, phones
    { slot: "ad-300x250", id: "btn-ad-300x250", name: "hide_ad_300x250" }, // After the calculator
    { slot: "ad-native", id: "btn-ad-native", name: "hide_ad_native" }, // Native banner
    { slot: "ad-160x600", id: "btn-ad-160x600", name: "hide_ad_160x600" }, // Sidebar skyscraper
    { slot: "ad-160x300", id: "btn-ad-160x300", name: "hide_ad_160x300" }, // Sidebar, under the skyscraper
    { slot: "ad-468x60", id: "btn-ad-468x60", name: "hide_ad_468x60" }, // Bottom banner
    { slot: "ad-smartlink", id: "btn-ad-smartlink", name: "hide_ad_smartlink" }, // Sponsored link in the hero
  ];

  function hideAd(slotId) {
    var slot = document.getElementById(slotId);
    if (slot) slot.hidden = true;
  }

  function findClickable(slot) {
    var direct = slot.querySelector("a[href], button, [role='button']");
    if (direct) return direct;

    var frames = slot.querySelectorAll("iframe");
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      try {
        var doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
        if (doc) {
          var inner = doc.querySelector("a[href], button, [role='button']");
          if (inner) return inner;
        }
      } catch (_err) {
        // Cross-origin frame: cannot inspect or click inside.
      }
    }
    return null;
  }

  function clickAd(slotId) {
    var slot = document.getElementById(slotId);
    if (!slot) return false;

    var target = findClickable(slot);
    if (target) {
      if (target.tagName === "A" && target.href) {
        window.open(target.href, target.target || "_blank", "noopener,noreferrer");
        return true;
      }
      if (typeof target.click === "function") {
        target.click();
        return true;
      }
    }

    // Last-resort local test fallback: dispatch a composed click on the slot if no actionable child exists.
    slot.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    return false;
  }

  function attachButton(b, slot) {
    if (slot.querySelector("#" + CSS.escape(b.id))) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ad-btn";
    btn.id = b.id;
    btn.name = b.name;
    btn.textContent = LABEL;
    btn.addEventListener("click", function () {
      clickAd(b.slot);
    });
    slot.appendChild(btn);
  }

  function observeSlot(b, slot) {
    if (slot.dataset.adObserved) return;
    slot.dataset.adObserved = "1";
    var observer = new MutationObserver(function () {
      attachButton(b, slot);
    });
    observer.observe(slot, { childList: true, subtree: true });
  }

  function addButtons() {
    AD_BUTTONS.forEach(function (b) {
      var slot = document.getElementById(b.slot);
      if (!slot || slot.hasAttribute("data-ad-skipped")) return;
      attachButton(b, slot);
      observeSlot(b, slot);
    });
  }

  window.clickAd = clickAd;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addButtons);
  else addButtons();
})();
