/* KaiQuest Official Website v2.1 — Visual-First Controller, Native Audio Engine & Pure-JS QR */
(function () {
  "use strict";

  var DATA = window.KAIQUEST_DATA;
  if (!DATA) return;

  function safeGetStorage(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      if (window.localStorage) window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  function parseQueryParams() {
    var searchParams = new URLSearchParams(window.location.search || "");
    var hash = window.location.hash || "";
    var qIdx = hash.indexOf("?");
    var hashParams = qIdx >= 0 ? new URLSearchParams(hash.slice(qIdx + 1)) : new URLSearchParams("");
    return {
      lang: searchParams.get("lang") || hashParams.get("lang") || "",
      code: searchParams.get("code") || hashParams.get("code") || "",
      utmSource: searchParams.get("utm_source") || hashParams.get("utm_source") || ""
    };
  }

  var initialParams = parseQueryParams();
  var initialLang =
    initialParams.lang === "en-US" || initialParams.lang === "zh-Hant-TW"
      ? initialParams.lang
      : safeGetStorage("kaiquest_lang") === "en-US"
      ? "en-US"
      : "zh-Hant-TW";

  var STATE = {
    lang: initialLang,
    currency: initialLang === "en-US" ? "USD" : "TWD",
    activeSampleId: "supermarket",
    playingSpeakSampleId: null,
    playingDanceTrackId: null,
    speakTab: "screen",
    danceTab: "ar",
    activeSquadId: "kai",
    activePortalId: "speak-story",
    activeRadarDomain: "speak-story",
    calcKids: 2,
    calcApps: "all",
    tutFilterApp: "all",
    tutFilterSub: "all",
    danceDevice: "ipad",
    activeTutorialId: null,
    carousel: { kaispeak: 0, kaidance: 0, kaidraw: 0, kaipiano: 0 },
    carouselPaused: { kaispeak: false, kaidance: false, kaidraw: false, kaipiano: false },
    arSplitPct: 42,
    gate: {
      a: 14,
      b: 6,
      expected: 84,
      attempts: 0,
      pendingAction: null,
      pendingLabel: ""
    },
    redeem: {
      code: "",
      valid: false,
      utmSource: ""
    },
    posters: {
      appFilter: "all",
      ratioFilter: "all"
    }
  };

  function t(key) {
    var dict = DATA.i18n[STATE.lang] || DATA.i18n["zh-Hant-TW"];
    return dict[key] !== undefined ? dict[key] : key;
  }

  function L(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[STATE.lang] || obj["zh-Hant-TW"] || obj["en-US"] || "";
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* App Store 上架狀態：data.js meta.appStoreIds 填入正式 App ID 後自動啟用跳轉 */
  function appStoreId(appKey) {
    var ids = (DATA.meta && DATA.meta.appStoreIds) || {};
    var id = String(ids[appKey] || "").trim();
    return /^\d+$/.test(id) ? id : "";
  }
  function anyAppStoreId() {
    return appStoreId("kaispeak") || appStoreId("kaidance");
  }
  function redeemAppId() {
    var id = String((DATA.meta && DATA.meta.redeemAppId) || "").trim();
    return /^\d+$/.test(id) ? id : anyAppStoreId();
  }
  function appStoreUrl(appKey) {
    var id = appStoreId(appKey);
    return id ? "https://apps.apple.com/app/id" + id : "";
  }
  function isMobileOrTablet() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
    return navigator.maxTouchPoints > 1 && window.innerWidth < 1024;
  }

  /* =========================================================
     1. Fixed Native Audio Engine (MP3 Primary + Clean en-US TTS Fallback)
     ========================================================= */
  var activeAudioEl = null;
  var cachedVoices = [];

  function refreshSpeechVoices() {
    try {
      if ("speechSynthesis" in window && typeof window.speechSynthesis.getVoices === "function") {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      }
    } catch (_) {
      cachedVoices = [];
    }
  }

  refreshSpeechVoices();
  try {
    if ("speechSynthesis" in window && "onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshSpeechVoices;
    }
  } catch (_) {}

  function pickNativeEnglishVoice() {
    if (!cachedVoices.length) refreshSpeechVoices();
    if (!cachedVoices.length) return null;

    var enUsVoices = cachedVoices.filter(function (v) {
      return v && typeof v.lang === "string" && /^en[-_]US$/i.test(v.lang);
    });
    var preferredNames = ["Samantha", "Ava", "Allison", "Google US English", "Microsoft Aria", "Alex", "Karen"];
    for (var i = 0; i < preferredNames.length; i++) {
      var found = enUsVoices.find(function (v) {
        return v.name && v.name.indexOf(preferredNames[i]) !== -1;
      });
      if (found) return found;
    }
    if (enUsVoices.length) return enUsVoices[0];

    var anyEn = cachedVoices.find(function (v) {
      return v && typeof v.lang === "string" && /^en([-_]|$)/i.test(v.lang);
    });
    return anyEn || null;
  }

  function stopAllAudio(skipRender) {
    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (_) {}
      activeAudioEl = null;
    }
    try {
      if ("speechSynthesis" in window && typeof window.speechSynthesis.cancel === "function") {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}

    STATE.playingSpeakSampleId = null;
    STATE.playingDanceTrackId = null;
    if (!skipRender) {
      renderKaiSpeakSampler();
      renderKaiDanceMusic();
    }
  }

  function speakEnglishFallback(textEn, onComplete) {
    var cleanText = String(textEn || "").replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();
    if (!cleanText) {
      if (typeof onComplete === "function") onComplete();
      return;
    }
    try {
      if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
        if (typeof onComplete === "function") onComplete();
        return;
      }
      window.speechSynthesis.cancel();
      var utter = new window.SpeechSynthesisUtterance(cleanText);
      utter.lang = "en-US";
      utter.rate = 0.94;
      utter.pitch = 1.0;
      var voice = pickNativeEnglishVoice();
      if (voice) utter.voice = voice;
      utter.onend = function () {
        if (typeof onComplete === "function") onComplete();
      };
      utter.onerror = function () {
        if (typeof onComplete === "function") onComplete();
      };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      if (typeof onComplete === "function") onComplete();
    }
  }

  function playKaiSpeakSample(sample) {
    if (!sample) return;
    var wasSame = STATE.playingSpeakSampleId === sample.id;
    stopAllAudio(true);
    if (wasSame) {
      renderKaiSpeakSampler();
      renderKaiDanceMusic();
      return;
    }

    STATE.playingSpeakSampleId = sample.id;
    renderKaiSpeakSampler();
    renderKaiDanceMusic();

    var audio = new Audio(sample.audioSrc);
    audio.preload = "auto";
    activeAudioEl = audio;

    audio.onended = function () {
      if (activeAudioEl === audio) {
        activeAudioEl = null;
        STATE.playingSpeakSampleId = null;
        renderKaiSpeakSampler();
      }
    };

    audio.onerror = function () {
      if (activeAudioEl !== audio) return;
      activeAudioEl = null;
      speakEnglishFallback(sample.sentenceEn, function () {
        STATE.playingSpeakSampleId = null;
        renderKaiSpeakSampler();
      });
    };

    var playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        if (activeAudioEl !== audio) return;
        activeAudioEl = null;
        speakEnglishFallback(sample.sentenceEn, function () {
          STATE.playingSpeakSampleId = null;
          renderKaiSpeakSampler();
        });
      });
    }
  }

  function playKaiDanceTrack(track) {
    if (!track) return;
    var wasSame = STATE.playingDanceTrackId === track.id;
    stopAllAudio(true);
    if (wasSame) {
      renderKaiSpeakSampler();
      renderKaiDanceMusic();
      return;
    }

    STATE.playingDanceTrackId = track.id;
    renderKaiSpeakSampler();
    renderKaiDanceMusic();

    var audio = new Audio(track.audioSrc);
    audio.preload = "auto";
    activeAudioEl = audio;

    audio.onended = function () {
      if (activeAudioEl === audio) {
        activeAudioEl = null;
        STATE.playingDanceTrackId = null;
        renderKaiDanceMusic();
      }
    };

    audio.onerror = function () {
      if (activeAudioEl === audio) {
        activeAudioEl = null;
        STATE.playingDanceTrackId = null;
        renderKaiDanceMusic();
      }
    };

    var playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        if (activeAudioEl === audio) {
          activeAudioEl = null;
          STATE.playingDanceTrackId = null;
          renderKaiDanceMusic();
        }
      });
    }
  }

  /* =========================================================
     2. Pure-JS Byte-Mode QR SVG Generator (Zero External API)
     ========================================================= */
  var QR_VERSIONS_L = [
    { ver: 2, size: 25, dataCw: 34, ecCw: 10, align: [6, 18] },
    { ver: 3, size: 29, dataCw: 55, ecCw: 15, align: [6, 22] },
    { ver: 4, size: 33, dataCw: 80, ecCw: 20, align: [6, 26] },
    { ver: 5, size: 37, dataCw: 108, ecCw: 26, align: [6, 30] },
    { ver: 6, size: 41, dataCw: 136, ecCw: 18, align: [6, 34], blocks: 2 }
  ];

  var GF_EXP = new Array(512);
  var GF_LOG = new Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    var poly = [1];
    for (var i = 0; i < ecLen; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = GF_EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var res = data.slice().concat(new Array(ecLen).fill(0));
    for (var i = 0; i < data.length; i++) {
      var coef = res[i];
      if (coef !== 0) {
        for (var j = 0; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
    }
    return res.slice(data.length);
  }

  function buildQrMatrix(text) {
    var bytes = [];
    for (var i = 0; i < text.length; i++) bytes.push(text.charCodeAt(i) & 0xff);

    var spec = QR_VERSIONS_L[2];
    for (var v = 0; v < QR_VERSIONS_L.length; v++) {
      if (bytes.length + 3 <= QR_VERSIONS_L[v].dataCw) {
        spec = QR_VERSIONS_L[v];
        break;
      }
    }

    var bits = [];
    function pushBits(val, len) {
      for (var b = len - 1; b >= 0; b--) bits.push((val >> b) & 1);
    }

    pushBits(0x4, 4);
    pushBits(bytes.length, 8);
    for (var k = 0; k < bytes.length; k++) pushBits(bytes[k], 8);

    var maxBits = spec.dataCw * 8;
    pushBits(0, Math.min(4, maxBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    var dataBytes = [];
    for (var idx = 0; idx < bits.length; idx += 8) {
      var byteVal = 0;
      for (var b2 = 0; b2 < 8; b2++) byteVal = (byteVal << 1) | bits[idx + b2];
      dataBytes.push(byteVal);
    }
    var padIdx = 0;
    while (dataBytes.length < spec.dataCw) {
      dataBytes.push(padIdx % 2 === 0 ? 0xec : 0x11);
      padIdx++;
    }

    var finalBytes;
    if (spec.blocks === 2) {
      var half = spec.dataCw / 2;
      var d1 = dataBytes.slice(0, half);
      var d2 = dataBytes.slice(half);
      var e1 = rsEncode(d1, spec.ecCw);
      var e2 = rsEncode(d2, spec.ecCw);
      finalBytes = [];
      for (var m = 0; m < half; m++) finalBytes.push(d1[m], d2[m]);
      for (var n = 0; n < spec.ecCw; n++) finalBytes.push(e1[n], e2[n]);
    } else {
      finalBytes = dataBytes.concat(rsEncode(dataBytes, spec.ecCw));
    }

    var size = spec.size;
    var grid = Array.from({ length: size }, function () { return new Array(size).fill(null); });
    var reserved = Array.from({ length: size }, function () { return new Array(size).fill(false); });

    function setMod(r, c, val, lock) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      grid[r][c] = val ? 1 : 0;
      if (lock) reserved[r][c] = true;
    }

    function placeFinder(top, left) {
      for (var r = -1; r <= 7; r++) {
        for (var c = -1; c <= 7; c++) {
          var rr = top + r;
          var cc = left + c;
          if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
          var inSq = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          var isDark = inSq && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setMod(rr, cc, isDark, true);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    for (var a = 8; a < size - 8; a++) {
      setMod(6, a, a % 2 === 0, true);
      setMod(a, 6, a % 2 === 0, true);
    }

    var ar = spec.align[1];
    var ac = spec.align[1];
    for (var dr = -2; dr <= 2; dr++) {
      for (var dc = -2; dc <= 2; dc++) {
        setMod(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1, true);
      }
    }

    setMod(size - 8, 8, true, true);
    for (var f = 0; f < 9; f++) {
      if (f !== 6) {
        if (!reserved[8][f]) setMod(8, f, false, true);
        if (!reserved[f][8]) setMod(f, 8, false, true);
      }
    }
    for (var f2 = 0; f2 < 8; f2++) {
      if (!reserved[8][size - 1 - f2]) setMod(8, size - 1 - f2, false, true);
      if (f2 < 7 && !reserved[size - 1 - f2][8]) setMod(size - 1 - f2, 8, false, true);
    }

    var stream = [];
    for (var sb = 0; sb < finalBytes.length; sb++) {
      for (var bit = 7; bit >= 0; bit--) stream.push((finalBytes[sb] >> bit) & 1);
    }

    var bitPtr = 0;
    var dir = -1;
    var col = size - 1;
    while (col > 0) {
      if (col === 6) col--;
      for (var step = 0; step < size; step++) {
        var row = dir === -1 ? size - 1 - step : step;
        for (var dx = 0; dx < 2; dx++) {
          var cc2 = col - dx;
          if (!reserved[row][cc2]) {
            var bitVal = bitPtr < stream.length ? stream[bitPtr++] : 0;
            if ((row + cc2) % 2 === 0) bitVal ^= 1;
            grid[row][cc2] = bitVal;
          }
        }
      }
      col -= 2;
      dir *= -1;
    }

    var formatBits = 0x77c4;
    for (var fb = 0; fb < 15; fb++) {
      var mod = ((formatBits >> fb) & 1) === 1;
      if (fb < 6) grid[fb][8] = mod ? 1 : 0;
      else if (fb < 8) grid[fb + 1][8] = mod ? 1 : 0;
      else grid[size - 15 + fb][8] = mod ? 1 : 0;

      if (fb < 8) grid[8][size - 1 - fb] = mod ? 1 : 0;
      else if (fb < 9) grid[8][15 - fb] = mod ? 1 : 0;
      else grid[8][14 - fb] = mod ? 1 : 0;
    }

    return { size: size, grid: grid };
  }

  function renderQrSvg(svgEl, text) {
    if (!svgEl) return;
    if (!text) {
      svgEl.innerHTML = "";
      return;
    }
    var qr = buildQrMatrix(text);
    var total = qr.size + 4;
    svgEl.setAttribute("viewBox", "0 0 " + total + " " + total);
    var rects = ['<rect width="' + total + '" height="' + total + '" fill="#FFFFFF"></rect>'];
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.grid[r][c] === 1) {
          rects.push('<rect x="' + (c + 2) + '" y="' + (r + 2) + '" width="1" height="1" fill="#0F172A"></rect>');
        }
      }
    }
    svgEl.innerHTML = rects.join("");
  }

  /* =========================================================
     3. I18n, Download Modal & Parental Gate (Apple Guideline 1.3)
     ========================================================= */
  function applyI18n() {
    document.documentElement.lang = STATE.lang;
    var pageType = document.body && document.body.dataset.page;
    var pageKey = pageType === "redeem" ? "pageTitle.redeem" : pageType === "posters" ? "pageTitle.posters" : "pageTitle.home";
    var titleText = t(pageKey);
    if (titleText && titleText !== pageKey) document.title = titleText;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val) el.textContent = val;
    });

    var redeemInput = document.getElementById("redeem-code-input");
    if (redeemInput) redeemInput.placeholder = t("redeem.placeholder");

    var gateInput = document.getElementById("gate-answer-input");
    if (gateInput) gateInput.placeholder = t("gate.placeholder");

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === STATE.lang);
    });

    /* 已上架（填入 App ID）時，下載文案自動切回「免費下載」 */
    function setLabel(selector, key) {
      document.querySelectorAll(selector).forEach(function (el) { el.textContent = t(key); });
    }
    if (anyAppStoreId()) {
      setLabel('[data-i18n="nav.download"]', "download.navLaunched");
      setLabel('[data-i18n="hero.ctaDownload"]', "download.heroLaunched");
      setLabel('[data-i18n="downloadModal.title"]', "download.modalTitleLaunched");
      setLabel('[data-i18n="downloadModal.subtitle"]', "download.modalSubtitleLaunched");
    }
    if (appStoreId("kaispeak")) {
      setLabel('[data-i18n="kaispeak.downloadBtn"]', "download.speakLaunched");
      setLabel('[data-gated-action="download-kaispeak"]', "download.storeBtnLaunched");
    }
    if (appStoreId("kaidance")) {
      setLabel('[data-i18n="kaidance.downloadBtn"]', "download.danceLaunched");
      setLabel('[data-gated-action="download-kaidance"]', "download.storeBtnLaunched");
    }
    var waitlistInput = document.getElementById("waitlist-email-input");
    if (waitlistInput) waitlistInput.placeholder = t("download.waitlistPlaceholder");
    setLabel("#waitlist-submit-btn", "download.waitlistBtn");
    setLabel("#waitlist-note", "download.waitlistNote");
  }

  /* 家長門禁通過後的明確下一步：上架前候補名單／上架後商店連結＋QR（PC）或直跳（手機平板） */
  function showDownloadResult(appKey, isPlan) {
    var modal = document.getElementById("download-modal");
    var result = document.getElementById("download-result");
    if (!modal || !result) return;
    var key = appKey;
    if (!appStoreId(key) && isPlan && anyAppStoreId()) {
      key = appStoreId("kaispeak") ? "kaispeak" : "kaidance";
    }
    var appName = key === "kaidance" ? "KaiDance" : "KaiSpeak";
    var url = appStoreUrl(key);
    var titleEl = document.getElementById("download-result-title");
    var descEl = document.getElementById("download-result-desc");
    var storeEl = document.getElementById("download-result-store");
    var waitlistEl = document.getElementById("download-result-waitlist");
    var msgEl = document.getElementById("waitlist-msg");
    if (msgEl) msgEl.textContent = "";
    if (url && isMobileOrTablet()) {
      window.location.href = url;
      return;
    }
    if (url) {
      if (titleEl) titleEl.textContent = appName + " · " + t("download.storeLinkLabel");
      if (descEl) descEl.textContent = t("download.qrCaption");
      var linkEl = document.getElementById("download-result-link");
      if (linkEl) { linkEl.href = url; linkEl.textContent = t("download.storeBtnLaunched"); }
      var qrEl = document.getElementById("download-result-qr");
      if (qrEl) renderQrSvg(qrEl, url);
      var capEl = document.getElementById("download-result-qr-caption");
      if (capEl) capEl.textContent = url;
      if (storeEl) storeEl.hidden = false;
      if (waitlistEl) waitlistEl.hidden = true;
    } else {
      if (titleEl) titleEl.textContent = appName + " " + t("download.comingSoonTitle");
      if (descEl) descEl.textContent = t(isPlan ? "download.planComingSoonDesc" : "download.comingSoonDesc");
      if (storeEl) storeEl.hidden = true;
      if (waitlistEl) waitlistEl.hidden = false;
    }
    result.hidden = false;
    modal.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  async function handleWaitlistSubmit() {
    var input = document.getElementById("waitlist-email-input");
    var msgEl = document.getElementById("waitlist-msg");
    var btn = document.getElementById("waitlist-submit-btn");
    var email = input ? String(input.value).trim() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (msgEl) msgEl.textContent = t("download.waitlistInvalid");
      if (input) input.focus();
      return;
    }
    var endpoint = String((DATA.meta && DATA.meta.waitlistEndpoint) || "https://kaiquest-preview.honga-ggai.workers.dev/api/waitlist");
    if (btn) btn.disabled = true;
    if (msgEl) msgEl.textContent = t("download.waitlistSending");
    try {
      var r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email, source: "download-modal" }) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.ok) throw new Error(d.error || r.status);
      if (msgEl) msgEl.textContent = d.duplicate ? t("download.waitlistDuplicate") : t("download.waitlistMailOpened");
      if (input) input.value = "";
    } catch (err) {
      if (msgEl) msgEl.textContent = t("download.waitlistFail");
    }
    if (btn) btn.disabled = false;
  }

  function showGateToast(msg) {
    var toast = document.getElementById("gate-status-toast");
    if (!toast) return;
    toast.textContent = t("gate.unlockedMsg") + " " + msg;
    toast.hidden = false;
    window.clearTimeout(showGateToast._timer);
    showGateToast._timer = window.setTimeout(function () {
      toast.hidden = true;
    }, 4500);
  }

  function newGateProblem() {
    var a = 12 + Math.floor(Math.random() * 8);
    var b = 3 + Math.floor(Math.random() * 7);
    STATE.gate.a = a;
    STATE.gate.b = b;
    STATE.gate.expected = a * b;
    var qEl = document.getElementById("gate-question");
    if (qEl) qEl.textContent = a + " × " + b + " = ?";
  }

  function openParentalGate(label, callback) {
    var modal = document.getElementById("parental-gate-modal");
    var input = document.getElementById("gate-answer-input");
    var err = document.getElementById("gate-error");
    if (!modal) return;
    STATE.gate.attempts = 0;
    STATE.gate.pendingAction = callback;
    STATE.gate.pendingLabel = label;
    newGateProblem();
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    if (input) input.value = "";
    modal.hidden = false;
    if (input) input.focus();
  }

  function closeParentalGate() {
    var modal = document.getElementById("parental-gate-modal");
    if (modal) modal.hidden = true;
    STATE.gate.pendingAction = null;
  }

  function initModalsAndGate() {
    var dlModal = document.getElementById("download-modal");
    var dlClose = document.getElementById("download-modal-close");
    if (dlClose && dlModal) {
      dlClose.addEventListener("click", function () { dlModal.hidden = true; });
    }
    var waitlistBtn = document.getElementById("waitlist-submit-btn");
    if (waitlistBtn) waitlistBtn.addEventListener("click", handleWaitlistSubmit);
    var waitlistInput = document.getElementById("waitlist-email-input");
    if (waitlistInput) {
      waitlistInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); handleWaitlistSubmit(); }
      });
    }

    var submitBtn = document.getElementById("gate-submit-btn");
    var cancelBtn = document.getElementById("gate-cancel-btn");
    var input = document.getElementById("gate-answer-input");
    var err = document.getElementById("gate-error");
    var gateModal = document.getElementById("parental-gate-modal");

    function handleGateSubmit() {
      var raw = input ? String(input.value).trim() : "";
      var val = /^\d+$/.test(raw) ? Number(raw) : NaN;
      if (Number.isSafeInteger(val) && val === STATE.gate.expected) {
        var cb = STATE.gate.pendingAction;
        var label = STATE.gate.pendingLabel;
        closeParentalGate();
        showGateToast(label);
        if (typeof cb === "function") cb();
      } else {
        STATE.gate.attempts += 1;
        if (err) {
          err.textContent = t("gate.error");
          err.hidden = false;
        }
        if (STATE.gate.attempts >= 3) {
          STATE.gate.attempts = 0;
          newGateProblem();
        }
        if (input) input.focus();
      }
    }

    if (submitBtn) submitBtn.addEventListener("click", handleGateSubmit);
    if (cancelBtn) cancelBtn.addEventListener("click", closeParentalGate);
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          handleGateSubmit();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (gateModal && !gateModal.hidden) closeParentalGate();
        if (dlModal && !dlModal.hidden) dlModal.hidden = true;
      }
    });

    document.addEventListener("click", function (e) {
      var openDl = e.target.closest("[data-open-download]");
      if (openDl && dlModal) {
        e.preventDefault();
        var resultEl = document.getElementById("download-result");
        if (resultEl) resultEl.hidden = true;
        dlModal.hidden = false;
        return;
      }

      var trigger = e.target.closest("[data-gated-action]");
      if (!trigger) return;
      if (trigger.id === "redeem-cta-btn" && !STATE.redeem.valid) return;
      e.preventDefault();

      if (dlModal && !dlModal.hidden) dlModal.hidden = true;
      var action = trigger.getAttribute("data-gated-action");
      var href = trigger.tagName === "A" ? (trigger.getAttribute("href") || "") : "";
      var label = trigger.textContent.trim();

      openParentalGate(label, function () {
        if (action.indexOf("download-") === 0) {
          showDownloadResult(action.slice("download-".length), false);
          return;
        }
        if (action.indexOf("plan-") === 0) {
          showDownloadResult("kaispeak", true);
          return;
        }
        if (action === "redeem" && STATE.redeem.valid) {
          if (redeemAppId()) {
            var link = document.getElementById("redeem-apple-link");
            if (link && /^https:\/\/apps\.apple\.com\//.test(link.textContent.trim())) {
              window.location.href = link.textContent.trim();
              return;
            }
          }
          var nextEl = document.getElementById("redeem-next-step");
          if (nextEl) {
            nextEl.textContent = t("redeem.nextStepPreLaunch");
            nextEl.hidden = false;
            nextEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
          return;
        }
        if (href && href.charAt(0) === "#") {
          var targetEl = document.getElementById(href.slice(1));
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
        } else if (href) {
          window.location.href = href;
        }
      });
    });
  }

  /* =========================================================
     4. Home Page Visual Renderers
     ========================================================= */
  function renderKaiSpeakSampler() {
    var chipsEl = document.getElementById("kaispeak-sample-chips");
    var cardEl = document.getElementById("kaispeak-sample-card");
    var islandsEl = document.getElementById("kaispeak-islands-strip");
    if (!chipsEl || !cardEl) return;

    var samples = DATA.kaispeakSamples;
    var active = samples.find(function (s) { return s.id === STATE.activeSampleId; }) || samples[0];

    chipsEl.innerHTML = samples
      .map(function (s) {
        var cls = s.id === active.id ? "sample-chip is-active" : "sample-chip";
        return '<button type="button" class="' + cls + '" data-sample-id="' + escHtml(s.id) + '">' + escHtml(L(s.chip)) + "</button>";
      })
      .join("");

    var isPlaying = STATE.playingSpeakSampleId === active.id;
    var btnLabel = isPlaying ? t("kaispeak.stopBtn") : t("kaispeak.playBtn");
    var btnCls = isPlaying ? "btn btn-accent btn-sm is-playing" : "btn btn-primary btn-sm";
    var zhSub = STATE.lang === "zh-Hant-TW" ? '<div style="font-size:0.78rem; color:var(--text-muted);">' + escHtml(active.sentenceZh) + "</div>" : "";

    cardEl.innerHTML =
      '<div style="min-width:0; flex:1;">' +
      '  <div style="font-weight:900; font-size:0.96rem; color:var(--text-primary);">“' + escHtml(active.sentenceEn) + '”</div>' +
      zhSub +
      "</div>" +
      '<div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">' +
      '  <span class="media-badge media-badge--actual">' + active.score + "%</span>" +
      '  <button type="button" id="kaispeak-play-sample-btn" class="' + btnCls + '" style="white-space:nowrap;" aria-pressed="' + (isPlaying ? "true" : "false") + '">' +
      '    <span class="audio-wave" aria-hidden="true"><span></span><span></span><span></span></span>' +
      "    <span>" + escHtml(btnLabel) + "</span>" +
      "  </button>" +
      "</div>";

    if (islandsEl) {
      islandsEl.innerHTML = DATA.kaispeakIslands
        .map(function (isl) {
          return (
            '<div class="mini-thumb-tile">' +
            '  <img src="' + escHtml(isl.image) + '" alt="' + escHtml(L(isl.name)) + '">' +
            "  <span>" + escHtml(L(isl.name)) + "</span>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function renderArChallengeStickman() {
    var svg = document.getElementById("ar-stickman-svg");
    if (!svg) return;
    var hudLabel =
      STATE.lang === "zh-Hant-TW"
        ? "⚡ 挑戰模式 · 彩線掉落 × 頭/手/腳互動得分"
        : "⚡ Challenge Mode · Falling Neon Bars × Stickman Hits";
    var scoreBadge = STATE.lang === "zh-Hant-TW" ? "+100 ⭐ 命中!" : "+100 ⭐ HIT!";

    svg.innerHTML =
      "<defs>" +
      '  <filter id="arNeonGlow" x="-30%" y="-30%" width="160%" height="160%">' +
      '    <feGaussianBlur stdDeviation="6" result="blur" />' +
      '    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>' +
      "  </filter>" +
      "</defs>" +
      '<g filter="url(#arNeonGlow)">' +
      '  <rect x="660" y="132" width="220" height="16" rx="8" fill="#38BDF8" />' +
      '  <rect x="740" y="255" width="240" height="16" rx="8" fill="#F472B6" />' +
      '  <rect x="630" y="420" width="210" height="16" rx="8" fill="#FACC15" />' +
      '  <rect x="770" y="575" width="230" height="16" rx="8" fill="#34D399" />' +
      "</g>" +
      '<g filter="url(#arNeonGlow)" stroke="#FACC15" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
      '  <line x1="530" y1="290" x2="670" y2="290" />' +
      '  <line x1="600" y1="248" x2="600" y2="470" />' +
      '  <line x1="530" y1="290" x2="455" y2="215" />' +
      '  <line x1="455" y1="215" x2="412" y2="128" />' +
      '  <line x1="670" y1="290" x2="736" y2="215" />' +
      '  <line x1="736" y1="215" x2="788" y2="140" />' +
      '  <line x1="548" y1="470" x2="652" y2="470" />' +
      '  <line x1="548" y1="470" x2="555" y2="605" />' +
      '  <line x1="555" y1="605" x2="545" y2="705" />' +
      '  <line x1="652" y1="470" x2="682" y2="600" />' +
      '  <line x1="682" y1="600" x2="762" y2="585" />' +
      '  <circle cx="600" cy="200" r="50" stroke="#38BDF8" stroke-width="8" fill="rgba(56,189,248,0.18)" />' +
      "</g>" +
      '<g fill="#FFFFFF" stroke="#FACC15" stroke-width="4">' +
      '  <circle cx="412" cy="128" r="10" /><circle cx="530" cy="290" r="10" />' +
      '  <circle cx="670" cy="290" r="10" /><circle cx="788" cy="140" r="12" stroke="#38BDF8" />' +
      '  <circle cx="548" cy="470" r="10" /><circle cx="652" cy="470" r="10" />' +
      '  <circle cx="545" cy="705" r="10" /><circle cx="762" cy="585" r="12" stroke="#34D399" />' +
      "</g>" +
      '<text x="600" y="132" text-anchor="middle" font-size="84">🦁</text>' +
      '<g>' +
      '  <rect x="780" y="90" width="175" height="36" rx="18" fill="#0F172A" fill-opacity="0.88" stroke="#38BDF8" stroke-width="2" />' +
      '  <text x="867" y="114" text-anchor="middle" font-size="18" font-weight="900" fill="#FACC15">' + escHtml(scoreBadge) + "</text>" +
      "</g>" +
      '<rect x="330" y="22" width="540" height="40" rx="20" fill="rgba(15,23,42,0.86)" stroke="#F472B6" stroke-width="2" />' +
      '<text x="600" y="48" text-anchor="middle" font-size="19" font-weight="800" fill="#FFFFFF">' + escHtml(hudLabel) + "</text>";
  }

  function updateArSplit(pct) {
    var clamped = Math.max(0, Math.min(100, Math.round(pct)));
    STATE.arSplitPct = clamped;
    var container = document.getElementById("ar-compare");
    var slider = document.getElementById("ar-slider-range");
    if (container) container.style.setProperty("--split-pct", clamped + "%");
    if (slider) slider.value = String(clamped);
  }

  function renderKaiDanceMusic() {
    var listEl = document.getElementById("kaidance-music-sampler");
    var squadEl = document.getElementById("kaidance-squad-row");

    if (listEl) {
      listEl.innerHTML = DATA.kaidanceSamples
        .map(function (tr) {
          var isPlaying = STATE.playingDanceTrackId === tr.id;
          var cardCls = isPlaying ? "music-track-card is-playing" : "music-track-card";
          var title = STATE.lang === "zh-Hant-TW" ? tr.titleZh : tr.titleEn;
          var btnText = isPlaying ? t("kaidance.pauseMusic") : t("kaidance.playMusic");
          return (
            '<div class="' + cardCls + '">' +
            '  <div class="music-track-head">' +
            '    <img src="' + escHtml(tr.cover) + '" alt="' + escHtml(title) + '" class="mini-vinyl">' +
            '    <div style="min-width:0; flex:1;">' +
            '      <strong style="font-size:0.84rem; display:block;">' + escHtml(title) + "</strong>" +
            '      <span style="font-size:0.72rem; color:var(--text-muted); display:block;">' + escHtml(tr.captain) + "</span>" +
            "    </div>" +
            "  </div>" +
            '  <button type="button" class="btn btn-pink btn-sm' + (isPlaying ? " is-playing" : "") + '" style="width:100%; white-space:nowrap;" data-dance-track="' + escHtml(tr.id) + '" aria-pressed="' + (isPlaying ? "true" : "false") + '">' +
            '    <span class="audio-wave" aria-hidden="true"><span></span><span></span><span></span></span>' +
            "    <span>" + escHtml(btnText) + "</span>" +
            "  </button>" +
            "</div>"
          );
        })
        .join("");
    }

    if (squadEl) {
      squadEl.innerHTML = DATA.kaidanceSquad
        .map(function (m) {
          var isActive = STATE.activeSquadId === m.id && STATE.danceTab === "squad";
          var cls = isActive ? "squad-select-btn is-active" : "squad-select-btn";
          var imgCls = m.imgClass ? ' class="' + escHtml(m.imgClass) + '"' : "";
          var pillText = isActive ? (STATE.lang === "zh-Hant-TW" ? "播放中" : "Playing") : "▶";
          return (
            '<button type="button" class="' + cls + '" data-squad-select="' + escHtml(m.id) + '" aria-pressed="' + (isActive ? "true" : "false") + '">' +
            '  <div class="squad-portrait-frame">' +
            '    <img src="' + escHtml(m.image) + '" alt="' + escHtml(m.name) + '"' + imgCls + ">" +
            '    <span class="squad-play-pill" aria-hidden="true">' + escHtml(pillText) + "</span>" +
            "  </div>" +
            '  <span class="squad-name-label">' + escHtml(m.name) + "</span>" +
            "</button>"
          );
        })
        .join("");
    }

    var captionEl = document.getElementById("kaidance-squad-caption");
    var activeKid = DATA.kaidanceSquad.find(function (m) { return m.id === STATE.activeSquadId; }) || DATA.kaidanceSquad[0];
    if (captionEl && activeKid) {
      captionEl.textContent = "🎬 " + activeKid.name + " · " + L(activeKid.action);
    }
  }

  function setDanceTab(mode, autoPlaySquad) {
    STATE.danceTab = mode;
    document.querySelectorAll("[data-dance-tab]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-dance-tab") === mode);
    });
    var arPanel = document.getElementById("kaidance-ar-panel");
    var squadPanel = document.getElementById("kaidance-squad-panel");
    var lobbyPanel = document.getElementById("kaidance-lobby-panel");
    var vidEl = document.getElementById("kaidance-squad-video");
    if (arPanel) arPanel.hidden = mode !== "ar";
    if (squadPanel) squadPanel.hidden = mode !== "squad";
    if (lobbyPanel) lobbyPanel.hidden = mode !== "lobby";

    if (vidEl) {
      if (mode === "squad") {
        var kid = DATA.kaidanceSquad.find(function (m) { return m.id === STATE.activeSquadId; }) || DATA.kaidanceSquad[0];
        if (kid && vidEl.getAttribute("src") !== kid.videoSrc) {
          vidEl.setAttribute("src", kid.videoSrc);
          vidEl.setAttribute("poster", kid.image);
          vidEl.load();
        }
        if (autoPlaySquad !== false) {
          vidEl.play().catch(function () {});
        }
      } else {
        vidEl.pause();
      }
    }
    renderKaiDanceMusic();
  }

  /* Bespoke Illustrated Storybook SVG Artworks for Future Universe Cards (模擬生成) */
  function getFutureBannerSvg(id) {
    if (id === "kaimusic") {
      return (
        '<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KaiMusic Illustrated Concept">' +
        '  <defs><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="100%" stop-color="#FDE68A"/></linearGradient></defs>' +
        '  <rect width="480" height="270" fill="url(#gm)"/>' +
        '  <circle cx="95" cy="70" r="42" fill="#F59E0B" opacity="0.25"/>' +
        '  <circle cx="240" cy="135" r="78" fill="#1E293B"/>' +
        '  <circle cx="240" cy="135" r="64" fill="none" stroke="#334155" stroke-width="3"/>' +
        '  <circle cx="240" cy="135" r="50" fill="none" stroke="#334155" stroke-width="2"/>' +
        '  <circle cx="240" cy="135" r="32" fill="#F59E0B"/>' +
        '  <circle cx="240" cy="135" r="8" fill="#FFFDF7"/>' +
        '  <path d="M352 72 L352 152 A16 12 0 1 1 340 140 L340 86 L388 74 L388 138 A16 12 0 1 1 376 126 L376 62 Z" fill="#EC4899"/>' +
        '  <circle cx="110" cy="185" r="14" fill="#2DD4BF"/>' +
        '  <path d="M124 185 L124 115 L154 106 L154 122 L134 128 L134 185 Z" fill="#2DD4BF"/>' +
        '  <circle cx="390" cy="210" r="24" fill="#38BDF8" opacity="0.35"/>' +
        "</svg>"
      );
    }
    if (id === "kaiwhy") {
      return (
        '<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KaiWhy Illustrated Concept">' +
        '  <defs><linearGradient id="gw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EDE9FE"/><stop offset="100%" stop-color="#CFFAFE"/></linearGradient></defs>' +
        '  <rect width="480" height="270" fill="url(#gw)"/>' +
        '  <circle cx="385" cy="70" r="36" fill="#7C3AED" opacity="0.18"/>' +
        '  <circle cx="115" cy="200" r="46" fill="#06B6D4" opacity="0.22"/>' +
        '  <ellipse cx="220" cy="152" rx="64" ry="70" fill="#7C3AED"/>' +
        '  <ellipse cx="220" cy="168" rx="42" ry="44" fill="#EDE9FE"/>' +
        '  <circle cx="198" cy="126" r="19" fill="#FFFFFF"/><circle cx="242" cy="126" r="19" fill="#FFFFFF"/>' +
        '  <circle cx="200" cy="126" r="9" fill="#1E293B"/><circle cx="240" cy="126" r="9" fill="#1E293B"/>' +
        '  <polygon points="220,136 210,150 230,150" fill="#F59E0B"/>' +
        '  <circle cx="320" cy="112" r="34" fill="#FFFFFF" fill-opacity="0.7" stroke="#06B6D4" stroke-width="8"/>' +
        '  <line x1="346" y1="138" x2="378" y2="170" stroke="#0284C7" stroke-width="11" stroke-linecap="round"/>' +
        '  <text x="320" y="124" text-anchor="middle" font-size="34" font-weight="900" fill="#7C3AED">?</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KaiStory Illustrated Concept">' +
      '  <defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE4E6"/><stop offset="100%" stop-color="#FEF3C7"/></linearGradient></defs>' +
      '  <rect width="480" height="270" fill="url(#gs)"/>' +
      '  <path d="M368 48 A30 30 0 1 0 398 92 A24 24 0 1 1 368 48 Z" fill="#F59E0B"/>' +
      '  <circle cx="110" cy="64" r="6" fill="#F43F5E"/><circle cx="145" cy="94" r="4" fill="#F59E0B"/><circle cx="330" cy="84" r="5" fill="#F43F5E"/>' +
      '  <path d="M110 198 Q175 162 240 186 Q305 162 370 198 L370 112 Q305 84 240 110 Q175 84 110 112 Z" fill="#FFFFFF" stroke="#F43F5E" stroke-width="5"/>' +
      '  <line x1="240" y1="110" x2="240" y2="186" stroke="#FDA4AF" stroke-width="4"/>' +
      '  <polygon points="240,48 249,72 275,72 254,87 262,110 240,95 218,110 226,87 205,72 231,72" fill="#FBBF24"/>' +
      '  <rect x="136" y="132" width="76" height="8" rx="4" fill="#FDA4AF"/>' +
      '  <rect x="136" y="148" width="60" height="8" rx="4" fill="#FED7AA"/>' +
      '  <rect x="268" y="132" width="76" height="8" rx="4" fill="#FDE68A"/>' +
      '  <rect x="268" y="148" width="58" height="8" rx="4" fill="#FDA4AF"/>' +
      "</svg>"
    );
  }

  function renderFutureUniverse() {
    var grid = document.getElementById("future-universe-grid");
    if (!grid || !DATA.futureUniverse) return;
    var imgMap = {
      kaimusic: "./assets/previews/concept_kaimusic_ui.jpg",
      kaiwhy: "./assets/previews/kaiwhy_logo.png",
      kaistory: "./assets/previews/concept_kaistory_ui.jpg"
    };
    var logoNote = {
      kaimusic: "KaiMusic · 英文歌曲學英文（Logo 待確認）",
      kaiwhy: "KaiWhy Logo",
      kaistory: "KaiStory · AI 故事接龍・魔法繪本（Logo 待確認）"
    };
    grid.innerHTML = DATA.futureUniverse
      .map(function (item) {
        var imgSrc = imgMap[item.id] || "";
        return (
          '<article class="future-card">' +
          '  <div class="future-art-banner">' +
          '    <img src="' + escHtml(imgSrc) + '" alt="' + escHtml(item.name) + ' Concept UI Preview">' +
          '    <span class="media-badge media-badge--sim" data-badge-type="sim" style="position:absolute; top:10px; right:10px; max-width:90%;">' + escHtml(t("badges.futureSim")) + "</span>" +
          "  </div>" +
          '  <div class="future-card-body">' +
          '    <div class="badge-strip" style="justify-content:space-between;">' +
          '      <strong style="font-size:1.1rem;">' + escHtml(item.name) + "</strong>" +
          '      <span style="font-size:0.76rem; font-weight:800; color:var(--indigo);">' + escHtml(item.wave) + " · " + escHtml(L(item.age)) + "</span>" +
          "    </div>" +
          '    <p style="font-size:0.86rem; color:var(--text-muted);">' + escHtml(L(item.desc)) + "</p>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSafetyShield() {
    var grid = document.getElementById("safety-shield-grid");
    if (!grid) return;
    grid.innerHTML = DATA.safetyShield
      .map(function (p) {
        return (
          '<article class="safety-card">' +
          '  <span class="safety-emoji" aria-hidden="true">' + p.emoji + "</span>" +
          '  <h3 style="font-size:1.02rem;">' + escHtml(L(p.title)) + "</h3>" +
          '  <p style="font-size:0.85rem; color:var(--text-muted);">' + escHtml(L(p.desc)) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderPricing() {
    var grid = document.getElementById("pricing-cards-grid");
    var timeline = document.getElementById("trial-timeline");
    var promoBar = document.getElementById("founder-promo-bar");
    var ladderWrap = document.getElementById("founder-ladder-wrap");
    var detailsWrap = document.getElementById("pricing-details-accordion");
    if (!grid) return;

    var isUsd = STATE.currency === "USD";
    var isZh = STATE.lang === "zh-Hant-TW";

    if (promoBar) {
      var promoText = isZh
        ? (isUsd
            ? "🎄 Wave 1 創始早鳥鎖價進行中：Family Pass 原價 $99.99 → 現在只要 $59.99/年（比單品只多 $10，解鎖全宇宙 7 款＋續約終身不漲價）"
            : "🎄 Wave 1 創始早鳥鎖價進行中：Family Pass 原價 NT$3,290 → 現在只要 NT$1,890/年（比單品只多 NT$300，解鎖全宇宙 7 款＋續約終身不漲價）")
        : (isUsd
            ? "🎄 Wave 1 Founder's Early-Bird Lock: Family Pass $99.99 → $59.99/yr (Only +$10 vs 1 App · Unlock All 7 Apps · Price Locked for Life)"
            : "🎄 Wave 1 Founder's Early-Bird Lock: Family Pass NT$3,290 → NT$1,890/yr (Only +NT$300 vs 1 App · Unlock All 7 Apps · Locked for Life)");
      var promoCta = isZh ? "查看早鳥鎖價詳情 →" : "See Founder's Offer →";
      promoBar.innerHTML =
        '<div class="container founder-promo-inner">' +
        '  <span class="founder-promo-badge">' + (isZh ? "EARLY-BIRD · 省 43%" : "EARLY-BIRD · SAVE 40%") + "</span>" +
        '  <span class="founder-promo-text">' + escHtml(promoText) + "</span>" +
        '  <a href="#pricing" class="founder-promo-cta">' + escHtml(promoCta) + "</a>" +
        "</div>";
    }

    if (ladderWrap && DATA.pricing.founderLadder) {
      var ladderTitle = isZh
        ? "📈 Family Pass「創始會員 4 階梯鎖價」—— 越早加入越省，續約終身鎖定！"
        : "📈 Family Pass Founder's 4-Stage Price Ladder — Join Early, Lock Your Rate for Life!";
      var ladderSub = isZh
        ? "隨 7 款 App（Wave 1→2→3→Full）陸續上架，新戶售價將逐步調回原價 NT$3,290/年（$99.99）；現在加入永遠鎖定 NT$1,890/年（$59.99），先買單品亦可隨時按比例退費無痛升級！"
        : "As all 7 apps launch (Wave 1→2→3→Full), pricing escalates to $99.99 / NT$3,290. Join in Wave 1 to lock $59.99 / NT$1,890 for life — or upgrade from single-app plans anytime with prorated refund!";
      ladderWrap.innerHTML =
        '<div class="ladder-head">' +
        "  <div>" +
        '    <strong class="ladder-title">' + escHtml(ladderTitle) + "</strong>" +
        '    <p class="ladder-sub">' + escHtml(ladderSub) + "</p>" +
        "  </div>" +
        '  <span class="ladder-lock-chip">' + (isZh ? "🔒 舊戶續約終身不漲價" : "🔒 Grandfathered Price Lock") + "</span>" +
        "</div>" +
        '<div class="ladder-grid">' +
        DATA.pricing.founderLadder
          .map(function (st, idx) {
            return (
              '<div class="ladder-step' + (st.active ? " is-current" : "") + '">' +
              '  <div class="ladder-step-top">' +
              '    <span class="ladder-step-num">' + (idx + 1) + "</span>" +
              '    <span class="ladder-stage-name">' + escHtml(st.stage) + "</span>" +
              "  </div>" +
              '  <div class="ladder-price">' + escHtml(st.price[STATE.currency] || st.price.TWD) + "</div>" +
              '  <div class="ladder-apps">' + escHtml(L(st.apps)) + "</div>" +
              '  <span class="ladder-tag">' + escHtml(L(st.tag)) + "</span>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";
    }

    document.querySelectorAll("[data-currency]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-currency") === STATE.currency);
    });

    grid.innerHTML = DATA.pricing.tiers
      .map(function (tier) {
        var cls = tier.recommended ? "card pricing-card is-recommended" : "card pricing-card";
        var ribbon = tier.recommended
          ? '<span class="recommended-ribbon">' + (isZh ? "🔥 Wave 1 創始鎖價 · 最超值" : "🔥 Wave 1 Founder's Lock · Best Value") + "</span>"
          : "";
        var featuresHtml = L(tier.features)
          .map(function (f) { return "<li>" + escHtml(f) + "</li>"; })
          .join("");
        var btnCls = tier.recommended ? "btn btn-primary" : "btn btn-outline";
        var ctaText = L(tier.cta);
        if (tier.id === "family") {
          if (isZh) {
            ctaText = isUsd ? "鎖定創始價 · 免費體驗 7 天（之後 $59.99/年）" : "鎖定創始價 · 免費體驗 7 天（之後 NT$1,890/年）";
          } else {
            ctaText = isUsd ? "Lock Founder's Rate · 7-Day Free Trial ($59.99/yr)" : "Lock Founder's Rate · 7-Day Free Trial (NT$1,890/yr)";
          }
        }
        var priceObj = tier.price[STATE.currency] || tier.price.TWD;
        var subObj = tier.subtext[STATE.currency] || tier.subtext.TWD;
        var origHtml = tier.origPrice
          ? '<div class="price-orig-row"><span class="price-orig-strike">' + escHtml(L(tier.origPrice[STATE.currency] || tier.origPrice.TWD)) + "</span>" +
            (tier.lockBadge ? '<span class="price-lock-pill">' + escHtml(L(tier.lockBadge)) + "</span>" : "") + "</div>"
          : "";

        return (
          '<article class="' + cls + '" data-plan-tier="' + escHtml(tier.id) + '">' +
          "  <div>" +
          ribbon +
          '    <h3 style="font-size:1.15rem;">' + escHtml(L(tier.name)) + "</h3>" +
          origHtml +
          '    <div class="price-figure">' + escHtml(L(priceObj)) + "</div>" +
          '    <div style="font-size:0.84rem; font-weight:700; color:var(--indigo); margin-bottom:12px;">' + escHtml(L(subObj)) + "</div>" +
          '    <ul class="tier-feature-list">' + featuresHtml + "</ul>" +
          "  </div>" +
          '  <button type="button" class="' + btnCls + '" style="width:100%;" data-gated-action="plan-' + escHtml(tier.id) + '">' +
          escHtml(ctaText) +
          "  </button>" +
          "</article>"
        );
      })
      .join("");

    if (detailsWrap && DATA.pricing.planDetails) {
      var detailsTitle = isZh ? "📋 購買方案詳情與創始會員保障說明" : "📋 Plan Details & Founder's Price-Lock Guarantee";
      detailsWrap.innerHTML =
        '<div class="pricing-details-head">' +
        '  <strong>' + escHtml(detailsTitle) + "</strong>" +
        '  <span style="font-size:0.82rem; color:var(--text-muted);">' + (isZh ? "點擊展開完整條款與常見問題" : "Click to expand full details & FAQ") + "</span>" +
        "</div>" +
        '<div class="pricing-details-list">' +
        DATA.pricing.planDetails
          .map(function (item) {
            return (
              '<details class="plan-detail-item"' + (item.open ? " open" : "") + ">" +
              '  <summary>' + escHtml(L(item.q)) + "</summary>" +
              '  <p>' + escHtml(L(item.a)) + "</p>" +
              "</details>"
            );
          })
          .join("") +
        "</div>";
    }

    if (timeline) {
      timeline.innerHTML = DATA.pricing.trialTimeline
        .map(function (st) {
          var descObj = st.desc[STATE.currency] || st.desc;
          var costObj = st.cost[STATE.currency] || st.cost;
          return (
            '<div class="trial-step-card">' +
            '  <div class="trial-step-top">' +
            '    <span style="color:var(--indigo);">' + escHtml(L(st.badge)) + "</span>" +
            '    <span class="media-badge media-badge--actual">' + escHtml(L(costObj)) + "</span>" +
            "  </div>" +
            "  <strong>" + escHtml(L(st.title)) + "</strong>" +
            '  <p style="font-size:0.84rem; color:var(--text-muted);">' + escHtml(L(descObj)) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  var brandIntroAudio = null;
  function stopBrandChime() {
    if (brandIntroAudio) {
      try { brandIntroAudio.pause(); brandIntroAudio.currentTime = 0; } catch (_) {}
    }
  }

  function playBrandChime() {
    try {
      stopBrandChime();
      if (!brandIntroAudio) {
        brandIntroAudio = new Audio("./assets/audio/kaiquest_intro_5s_audio.mp3");
        brandIntroAudio.preload = "auto";
      }
      brandIntroAudio.currentTime = 0;
      var p = brandIntroAudio.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } catch (_) {}
  }

  function renderBrandPortal() {
    var pillsEl = document.getElementById("portal-pills-row");
    var infoEl = document.getElementById("portal-info-card");
    if (!pillsEl || !infoEl || !DATA.portalPetals) return;

    var active = DATA.portalPetals.find(function (p) { return p.id === STATE.activePortalId; }) || DATA.portalPetals[0];

    document.querySelectorAll("[data-portal-petal]").forEach(function (g) {
      g.classList.toggle("is-selected", g.getAttribute("data-portal-petal") === active.id);
    });

    pillsEl.innerHTML = DATA.portalPetals
      .map(function (p) {
        var cls = p.id === active.id ? "portal-pill is-selected" : "portal-pill";
        return (
          '<button type="button" class="' + cls + '" style="--petal-color:' + escHtml(p.color) + ';" data-portal-select="' + escHtml(p.id) + '">' +
          '  <span class="portal-dot" aria-hidden="true"></span>' +
          "  <span>" + escHtml(p.shortName || L(p.name)) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var appsHtml = (active.apps || [])
      .map(function (app) {
        return (
          '<button type="button" class="portal-app-chip" data-portal-go="' + escHtml(app.href) + '">' +
          "  <span>" + escHtml(app.name) + "</span>" +
          '  <span class="portal-app-status">' + escHtml(L(app.status)) + "</span>" +
          "</button>"
        );
      })
      .join("");

    infoEl.innerHTML =
      '<div style="flex:1; min-width:220px; text-align:left;">' +
      '  <strong style="font-size:1rem; color:' + escHtml(active.color) + '; display:block;">' + escHtml(L(active.name)) + "</strong>" +
      '  <span style="font-size:0.84rem; color:#E2E8F0; display:block; margin-top:2px;">' + escHtml(L(active.desc)) + "</span>" +
      '  <div class="portal-domain-apps">' + appsHtml + "</div>" +
      "</div>" +
      '<button type="button" class="btn btn-primary btn-sm" style="background:' + escHtml(active.color) + '; box-shadow:none;" data-portal-go="' + escHtml(active.href) + '">' +
      escHtml(t("portal.enter")) +
      "</button>";
  }

  function triggerPortalBloom() {
    var card = document.getElementById("brand-intro-card");
    if (!card) return;
    card.classList.remove("is-blooming");
    void card.offsetWidth;
    card.classList.add("is-blooming");
    playBrandChime();
  }

  function initBrandPortal() {
    var openBtn = document.getElementById("open-brand-intro-btn");
    var modal = document.getElementById("brand-intro-modal");
    var closeBtn = document.getElementById("brand-intro-close");
    var replayBtn = document.getElementById("brand-intro-replay");
    var flowerPane = document.getElementById("portal-flower-pane");
    var videoPane = document.getElementById("portal-video-pane");
    var introVideo = document.getElementById("brand-intro-video");
    var tabFlower = document.getElementById("portal-tab-flower");
    var tabVideo = document.getElementById("portal-tab-video");
    if (!modal) return;

    function setPortalMode(mode) {
      var isVideo = mode === "video";
      if (flowerPane) flowerPane.hidden = isVideo;
      if (videoPane) {
        videoPane.hidden = !isVideo;
        videoPane.style.display = isVideo ? "flex" : "none";
      }
      if (tabFlower) {
        tabFlower.className = isVideo ? "btn btn-soft btn-sm" : "btn btn-accent btn-sm";
      }
      if (tabVideo) {
        tabVideo.className = isVideo ? "btn btn-accent btn-sm" : "btn btn-soft btn-sm";
      }
      if (introVideo) {
        if (isVideo) {
          stopBrandChime();
          introVideo.currentTime = 0;
          var p = introVideo.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        } else {
          introVideo.pause();
        }
      }
    }

    function closePortal() {
      modal.hidden = true;
      stopBrandChime();
      if (introVideo) introVideo.pause();
    }

    function openPortal() {
      modal.hidden = false;
      setPortalMode("flower");
      renderBrandPortal();
      triggerPortalBloom();
    }

    if (openBtn) openBtn.addEventListener("click", openPortal);
    if (closeBtn) closeBtn.addEventListener("click", closePortal);
    if (replayBtn) replayBtn.addEventListener("click", triggerPortalBloom);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closePortal();
        return;
      }
      var modeBtn = e.target.closest("[data-portal-mode]");
      if (modeBtn) {
        setPortalMode(modeBtn.getAttribute("data-portal-mode"));
        return;
      }
      var petal = e.target.closest("[data-portal-petal]");
      if (petal) {
        STATE.activePortalId = petal.getAttribute("data-portal-petal");
        renderBrandPortal();
        return;
      }
      var pill = e.target.closest("[data-portal-select]");
      if (pill) {
        STATE.activePortalId = pill.getAttribute("data-portal-select");
        renderBrandPortal();
        return;
      }
      var goBtn = e.target.closest("[data-portal-go]");
      if (goBtn) {
        var href = goBtn.getAttribute("data-portal-go");
        closePortal();
        if (href && href.charAt(0) === "#") {
          var target = document.getElementById(href.slice(1));
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closePortal();
    });
  }

  function renderTalentRadar() {
    var wrap = document.getElementById("talent-radar-wrap");
    if (!wrap || !DATA.roadmapDomains) return;
    var domains = DATA.roadmapDomains;
    var active = domains.find(function (d) { return d.id === STATE.activeRadarDomain; }) || domains[0];

    var cx = 175, cy = 165, R = 108;
    var angles = [-90, -18, 54, 126, 198];
    var ringSvg = [0.35, 0.65, 0.95].map(function (ratio) {
      var pts = angles.map(function (deg) {
        var rad = (deg * Math.PI) / 180;
        return (cx + Math.cos(rad) * R * ratio).toFixed(1) + "," + (cy + Math.sin(rad) * R * ratio).toFixed(1);
      }).join(" ");
      return '<polygon points="' + pts + '" fill="none" stroke="rgba(79,70,229,0.16)" stroke-width="1.4" stroke-dasharray="4 3"/>';
    }).join("");

    var petalSvg = domains.map(function (d, i) {
      var deg = angles[i];
      var rad = (deg * Math.PI) / 180;
      var ex = cx + Math.cos(rad) * R;
      var ey = cy + Math.sin(rad) * R;
      var lx = cx + Math.cos(rad) * (R + 30);
      var ly = cy + Math.sin(rad) * (R + 26);
      var isAct = d.id === active.id;
      var rot = deg + 90;
      return (
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="' + escHtml(d.color) + '" stroke-opacity="' + (isAct ? "0.85" : "0.28") + '" stroke-width="' + (isAct ? "3" : "1.6") + '"/>' +
        '<g class="radar-axis-node' + (isAct ? " is-active" : "") + '" data-radar-select="' + escHtml(d.id) + '">' +
        '  <g transform="translate(' + cx + ',' + cy + ') rotate(' + rot + ')">' +
        '    <path d="M 0 -16 C -18 -34 -24 -76 0 -98 C 24 -76 18 -34 0 -16 Z" fill="' + escHtml(d.color) + '" fill-opacity="' + (isAct ? "0.34" : "0.14") + '" stroke="' + escHtml(d.color) + '" stroke-width="' + (isAct ? "2.4" : "1.2") + '"/>' +
        "  </g>" +
        '  <circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="' + (isAct ? "11" : "8") + '" fill="' + escHtml(d.color) + '" stroke="#FFF" stroke-width="2.5"/>' +
        '  <text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="900" fill="' + (isAct ? escHtml(d.color) : "#1E293B") + '">' + escHtml(L(d.dimension)) + "</text>" +
        "</g>"
      );
    }).join("");

    var primaryApp = active.apps[0];
    var appChips = active.apps.map(function (a) {
      return '<a href="' + escHtml(a.href) + '" class="feature-pill" style="text-decoration:none; border-color:' + escHtml(active.color) + '; color:#1E293B;"><strong>' + escHtml(a.name) + "</strong> · " + escHtml(L(a.status)) + "</a>";
    }).join("");

    wrap.innerHTML =
      '<div class="radar-svg-wrap">' +
      '  <strong style="font-size:0.96rem; color:var(--text-ink);">' + escHtml(t("radar.title")) + "</strong>" +
      '  <svg class="talent-radar-svg" viewBox="0 0 350 325" aria-label="Five-Petal Talent Radar">' +
      ringSvg +
      petalSvg +
      '    <circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>' +
      '    <circle cx="' + (cx - 6) + '" cy="' + (cy - 2) + '" r="2.3" fill="#1E293B"/><circle cx="' + (cx + 6) + '" cy="' + (cy - 2) + '" r="2.3" fill="#1E293B"/>' +
      '    <path d="M ' + (cx - 5) + " " + (cy + 4) + " Q " + cx + " " + (cy + 9) + " " + (cx + 5) + " " + (cy + 4) + '" stroke="#1E293B" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      "  </svg>" +
      '  <span style="font-size:0.76rem; color:var(--text-muted); text-align:center;">' + escHtml(t("radar.hint")) + "</span>" +
      "</div>" +
      '<div class="radar-preview-card" style="--domain-color:' + escHtml(active.color) + ';">' +
      '  <div class="badge-strip" style="justify-content:space-between;">' +
      '    <strong style="font-size:1.08rem; color:' + escHtml(active.color) + ';">● ' + escHtml(L(active.title)) + " · " + escHtml(L(active.dimension)) + "</strong>" +
      '    <a href="' + escHtml(primaryApp.href) + '" class="btn btn-primary btn-sm" style="background:' + escHtml(active.color) + '; box-shadow:none;">' + escHtml(t("radar.jumpBtn")) + "</a>" +
      "  </div>" +
      '  <img src="' + escHtml(active.thumb) + '" alt="' + escHtml(L(active.title)) + ' Visual Preview" class="radar-preview-thumb">' +
      '  <div class="feature-pill-row">' + appChips + "</div>" +
      '  <p style="font-size:0.84rem; color:#334155; font-weight:700;">' + escHtml(L(primaryApp.ability)) + "</p>" +
      "</div>";
  }

  function renderPricingDecisionHub() {
    var hub = document.getElementById("pricing-decision-hub");
    if (!hub) return;
    var isUsd = STATE.currency === "USD";
    var mYr = isUsd ? 119.88 : 3840;
    var aYr = isUsd ? 49.99 : 1590;
    var fYr = isUsd ? 59.99 : 1890;
    var fmt = function (v) { return isUsd ? "$" + v.toFixed(2) : "NT$" + Math.round(v).toLocaleString(); };
    var perDay = isUsd ? "$0.16 / day" : "平均 NT$5.2 / 天";
    var saveSinglePct = Math.round((1 - aYr / mYr) * 100);

    // Recommendation logic based on toggles
    var recFamily = STATE.calcApps === "all" || STATE.calcKids >= 2;
    var recPlanName = recFamily
      ? (STATE.lang === "en-US" ? "Family Pass (Wave 1 Founder's Lock)" : "Family Pass（Wave 1 創始鎖價）")
      : (STATE.lang === "en-US" ? "Single App Annual" : "單品年費 VIP");
    var recPrice = recFamily ? (isUsd ? "$59.99 / yr" : "NT$1,890 / 年") : (isUsd ? "$49.99 / yr" : "NT$1,590 / 年");
    var recReason = recFamily
      ? (STATE.lang === "en-US"
          ? "Best value! Only +$10 over 1 app — locks $59.99/yr for life (regular $99.99) and unlocks all 7 apps (" + perDay + ")!"
          : "最超值首選！比單品年費只多 NT$300，立即鎖定終身創始價 NT$1,890/年（原價 NT$3,290，年省 NT$1,400），解鎖全系列 7 款 App（" + perDay + "）！")
      : (STATE.lang === "en-US"
          ? "Smart choice for trying 1 app — saves " + saveSinglePct + "% (" + fmt(mYr - aYr) + "/yr)! Upgrade to Family Pass anytime with automatic prorated refund for unused days."
          : "單品專攻 1 款 App 省 " + saveSinglePct + "%（年省 " + fmt(mYr - aYr) + "）！日後隨時可升級全宇宙 7 款 Family Pass，系統會自動按未用天數比例退還原方案餘額。");

    var bar1Label = STATE.lang === "en-US" ? "Single App Monthly (×12 mo)" : "單品月費（12 個月累計）";
    var bar2Label = STATE.lang === "en-US" ? "Single App Annual (Save " + saveSinglePct + "%)" : "單品年費（現省 " + saveSinglePct + "%）";
    var bar3Label = STATE.lang === "en-US" ? "Family Pass (7 Apps × 5 Kids · " + perDay + ")" : "Family Pass 全家桶（7 款 × 5 孩 · " + perDay + "）";

    hub.innerHTML =
      '<div class="decision-card">' +
      '  <div>' +
      '    <strong style="font-size:1.05rem; display:block;">' + escHtml(t("pricingViz.chartTitle")) + "</strong>" +
      '    <span style="font-size:0.82rem; color:var(--text-muted);">' + escHtml(t("pricingViz.chartSub")) + "</span>" +
      "  </div>" +
      '  <div class="savings-bar-list">' +
      '    <div class="savings-bar-item">' +
      '      <div class="savings-bar-head"><span>' + escHtml(bar1Label) + '</span><span style="color:#64748B;">' + escHtml(fmt(mYr)) + "</span></div>" +
      '      <div class="savings-bar-track"><div class="savings-bar-fill" style="width:100%; background:#94A3B8;">100%</div></div>' +
      "    </div>" +
      '    <div class="savings-bar-item">' +
      '      <div class="savings-bar-head"><span>' + escHtml(bar2Label) + '</span><span style="color:#059669;">' + escHtml(fmt(aYr)) + "</span></div>" +
      '      <div class="savings-bar-track"><div class="savings-bar-fill" style="width:' + Math.round((aYr / mYr) * 100) + '%; background:#10B981;">-' + saveSinglePct + "%</div></div>" +
      "    </div>" +
      '    <div class="savings-bar-item">' +
      '      <div class="savings-bar-head"><span style="color:var(--indigo);">★ ' + escHtml(bar3Label) + '</span><span style="color:var(--indigo);">' + escHtml(fmt(fYr)) + "</span></div>" +
      '      <div class="savings-bar-track"><div class="savings-bar-fill" style="width:' + Math.round((fYr / mYr) * 100) + '%; background:linear-gradient(90deg,#4F46E5,#EC4899);">7 Apps ★</div></div>' +
      "    </div>" +
      "  </div>" +
      '  <table class="compare-mini-table">' +
      "    <thead><tr><th>" + escHtml(t("pricingViz.colFeature")) + "</th><th>" + escHtml(t("pricingViz.colMonthly")) + "</th><th>" + escHtml(t("pricingViz.colAnnual")) + '</th><th style="color:var(--indigo);">' + escHtml(t("pricingViz.colFamily")) + "</th></tr></thead>" +
      "    <tbody>" +
      "      <tr><td>" + escHtml(t("pricingViz.rowApps")) + "</td><td>1</td><td>1</td><td><strong>7 (All)</strong></td></tr>" +
      "      <tr><td>" + escHtml(t("pricingViz.rowKids")) + "</td><td>5</td><td>5</td><td><strong>5</strong></td></tr>" +
      "      <tr><td>" + escHtml(t("pricingViz.rowFuture")) + "</td><td>—</td><td>—</td><td><strong>✅</strong></td></tr>" +
      "      <tr><td>" + escHtml(t("pricingViz.rowTrial")) + "</td><td>—</td><td>✅</td><td><strong>✅</strong></td></tr>" +
      "    </tbody>" +
      "  </table>" +
      "</div>" +
      '<div class="decision-card">' +
      '  <strong style="font-size:1.05rem;">' + escHtml(t("pricingViz.calcTitle")) + "</strong>" +
      '  <div>' +
      '    <span style="font-size:0.8rem; font-weight:800; color:var(--text-muted); display:block; margin-bottom:6px;">' + escHtml(t("pricingViz.qKids")) + "</span>" +
      '    <div class="calc-toggle-group">' +
      '      <button type="button" class="calc-pill' + (STATE.calcKids === 1 ? " is-active" : "") + '" data-calc-kids="1">' + escHtml(t("pricingViz.k1")) + "</button>" +
      '      <button type="button" class="calc-pill' + (STATE.calcKids === 2 ? " is-active" : "") + '" data-calc-kids="2">' + escHtml(t("pricingViz.k2")) + "</button>" +
      "    </div>" +
      "  </div>" +
      '  <div>' +
      '    <span style="font-size:0.8rem; font-weight:800; color:var(--text-muted); display:block; margin-bottom:6px;">' + escHtml(t("pricingViz.qApps")) + "</span>" +
      '    <div class="calc-toggle-group">' +
      '      <button type="button" class="calc-pill' + (STATE.calcApps === "one" ? " is-active" : "") + '" data-calc-apps="one">' + escHtml(t("pricingViz.a1")) + "</button>" +
      '      <button type="button" class="calc-pill' + (STATE.calcApps === "all" ? " is-active" : "") + '" data-calc-apps="all">' + escHtml(t("pricingViz.aAll")) + "</button>" +
      "    </div>" +
      "  </div>" +
      '  <div id="calc-result-box" class="calc-result-box">' +
      '    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">' +
      '      <strong style="font-size:1.06rem; color:var(--indigo);">✨ ' + escHtml(recPlanName) + "</strong>" +
      '      <span class="status-pill status-pill--live">' + escHtml(recPrice) + "</span>" +
      "    </div>" +
      '    <p style="font-size:0.84rem; color:#334155; font-weight:700; line-height:1.5;">' + escHtml(recReason) + "</p>" +
      "  </div>" +
      "</div>";
  }

  function renderRoadmapGuide() {
    var grid = document.getElementById("roadmap-matrix-grid");
    if (!grid || !DATA.roadmapDomains) return;
    grid.innerHTML = DATA.roadmapDomains
      .map(function (domain) {
        var appsHtml = domain.apps
          .map(function (app) {
            var pillCls =
              app.statusType === "live"
                ? "status-pill status-pill--live"
                : app.statusType === "next"
                ? "status-pill status-pill--next"
                : "status-pill status-pill--planned";
            return (
              '<a href="' + escHtml(app.href) + '" class="domain-app-link">' +
              '  <div class="domain-app-top">' +
              '    <span class="domain-app-name">' + escHtml(app.name) + "</span>" +
              '    <span class="' + pillCls + '">' + escHtml(L(app.status)) + "</span>" +
              "  </div>" +
              '  <span class="domain-app-age">' + escHtml(L(app.age)) + "</span>" +
              '  <span class="domain-app-ability">' + escHtml(L(app.ability)) + "</span>" +
              "</a>"
            );
          })
          .join("");
        return (
          '<div class="domain-col-card" style="--domain-color:' + escHtml(domain.color) + ';">' +
          '  <div class="domain-col-head">' +
          '    <span class="domain-petal-dot" aria-hidden="true"></span>' +
          "    <span>" + escHtml(L(domain.title)) + "</span>" +
          "  </div>" +
          '  <div class="domain-thumb-wrap"><img src="' + escHtml(domain.thumb) + '" alt="' + escHtml(L(domain.title)) + ' Visual" class="domain-thumb-img"></div>' +
          appsHtml +
          "</div>"
        );
      })
      .join("");
  }

  function renderCarousel(appKey) {
    var map = {
      kaispeak: DATA.kaispeakSlides,
      kaidance: DATA.kaidanceSlides,
      kaidraw: DATA.kaidrawSlides,
      kaipiano: DATA.kaipianoSlides
    };
    var slidesData = map[appKey];
    if (!slidesData || !slidesData.length) return;
    var total = slidesData.length;
    var idx = ((STATE.carousel[appKey] || 0) % total + total) % total;
    STATE.carousel[appKey] = idx;

    document.querySelectorAll('[data-carousel-slide="' + appKey + '"]').forEach(function (el) {
      el.classList.toggle("is-active", Number(el.getAttribute("data-slide-index")) === idx);
    });

    document.querySelectorAll('[data-carousel-dot="' + appKey + '"]').forEach(function (dot) {
      dot.classList.toggle("is-active", Number(dot.getAttribute("data-slide-to")) === idx);
    });

    var meta = slidesData[idx];
    var badgeEl = document.getElementById(appKey + "-slide-badge");
    if (badgeEl && meta) {
      badgeEl.className =
        meta.badgeType === "sim"
          ? "media-badge media-badge--sim"
          : meta.badgeType === "preview"
          ? "media-badge media-badge--preview"
          : "media-badge media-badge--actual";
      badgeEl.setAttribute("data-badge-type", meta.badgeType);
      badgeEl.textContent = t(meta.badgeKey);
    }

    var captionEl = document.getElementById(appKey + "-slide-caption");
    if (captionEl && meta) captionEl.textContent = L(meta.caption);

    var counterEl = document.getElementById(appKey + "-slide-counter");
    if (counterEl) counterEl.textContent = (idx + 1) + " / " + total;

    if (appKey === "kaidance") {
      var videoEl = document.getElementById("kaidance-squad-video");
      if (idx === 3 && videoEl) {
        var kid = DATA.kaidanceSquad.find(function (m) { return m.id === STATE.activeSquadId; }) || DATA.kaidanceSquad[0];
        if (kid && videoEl.getAttribute("src") !== kid.videoSrc) {
          videoEl.setAttribute("src", kid.videoSrc);
          videoEl.setAttribute("poster", kid.image);
          videoEl.load();
        }
        var p = videoEl.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
        renderKaiDanceMusic();
      } else if (videoEl) {
        try { videoEl.pause(); } catch (_) {}
      }
    }
  }

  function goToSlide(appKey, idx, pauseAuto) {
    if (pauseAuto) STATE.carouselPaused[appKey] = true;
    STATE.carousel[appKey] = idx;
    renderCarousel(appKey);
  }

  function initCarousels() {
    ["kaispeak", "kaidance", "kaidraw", "kaipiano"].forEach(function (appKey) {
      var shell = document.getElementById(appKey + "-carousel");
      if (!shell) return;

      shell.addEventListener("click", function (e) {
        var prevBtn = e.target.closest('[data-carousel-prev="' + appKey + '"]');
        if (prevBtn) {
          goToSlide(appKey, (STATE.carousel[appKey] || 0) - 1, true);
          return;
        }
        var nextBtn = e.target.closest('[data-carousel-next="' + appKey + '"]');
        if (nextBtn) {
          goToSlide(appKey, (STATE.carousel[appKey] || 0) + 1, true);
          return;
        }
        var dotBtn = e.target.closest('[data-carousel-dot="' + appKey + '"]');
        if (dotBtn) {
          goToSlide(appKey, Number(dotBtn.getAttribute("data-slide-to")), true);
        }
      });

      shell.addEventListener("mouseenter", function () { STATE.carouselPaused[appKey] = true; });
      shell.addEventListener("mouseleave", function () { STATE.carouselPaused[appKey] = false; });

      window.setInterval(function () {
        if (STATE.carouselPaused[appKey]) return;
        // Do not auto-advance while user is watching KaiDance squad video on Slide 4
        if (appKey === "kaidance" && STATE.carousel.kaidance === 3) return;
        goToSlide(appKey, (STATE.carousel[appKey] || 0) + 1, false);
      }, 5500);
    });
  }

  function initHomeInteractions() {
    var chipsEl = document.getElementById("kaispeak-sample-chips");
    if (chipsEl) {
      chipsEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-sample-id]");
        if (!btn) return;
        stopAllAudio(true);
        STATE.activeSampleId = btn.getAttribute("data-sample-id");
        renderKaiSpeakSampler();
        renderKaiDanceMusic();
      });
    }

    var speakCardEl = document.getElementById("kaispeak-sample-card");
    if (speakCardEl) {
      speakCardEl.addEventListener("click", function (e) {
        var playBtn = e.target.closest("#kaispeak-play-sample-btn");
        if (!playBtn) return;
        var sample = DATA.kaispeakSamples.find(function (s) { return s.id === STATE.activeSampleId; }) || DATA.kaispeakSamples[0];
        playKaiSpeakSample(sample);
      });
    }

    document.querySelectorAll("[data-speak-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var mode = tab.getAttribute("data-speak-tab");
        STATE.speakTab = mode;
        document.querySelectorAll("[data-speak-tab]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-speak-tab") === mode);
        });
        var sc = document.getElementById("kaispeak-screen-panel");
        var mp = document.getElementById("kaispeak-map-panel");
        if (sc) sc.hidden = mode !== "screen";
        if (mp) mp.hidden = mode !== "map";
      });
    });

    var musicEl = document.getElementById("kaidance-music-sampler");
    if (musicEl) {
      musicEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-dance-track]");
        if (!btn) return;
        var id = btn.getAttribute("data-dance-track");
        var track = DATA.kaidanceSamples.find(function (tr) { return tr.id === id; });
        playKaiDanceTrack(track);
      });
    }

    document.querySelectorAll("[data-dance-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        setDanceTab(tab.getAttribute("data-dance-tab"), true);
      });
    });

    var squadRowEl = document.getElementById("kaidance-squad-row");
    if (squadRowEl) {
      squadRowEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-squad-select]");
        if (!btn) return;
        STATE.activeSquadId = btn.getAttribute("data-squad-select");
        renderKaiDanceMusic();
        goToSlide("kaidance", 3, true);
      });
    }

    var slider = document.getElementById("ar-slider-range");
    if (slider) {
      slider.addEventListener("input", function () { updateArSplit(Number(slider.value)); });
    }

    var compareEl = document.getElementById("ar-compare");
    if (compareEl) {
      var dragging = false;
      function pointerToPct(clientX) {
        var rect = compareEl.getBoundingClientRect();
        if (!rect.width) return;
        updateArSplit(((clientX - rect.left) / rect.width) * 100);
      }
      compareEl.addEventListener("mousedown", function (e) { dragging = true; pointerToPct(e.clientX); });
      window.addEventListener("mousemove", function (e) { if (dragging) pointerToPct(e.clientX); });
      window.addEventListener("mouseup", function () { dragging = false; });
      compareEl.addEventListener("touchstart", function (e) { dragging = true; if (e.touches[0]) pointerToPct(e.touches[0].clientX); }, { passive: true });
      compareEl.addEventListener("touchmove", function (e) { if (dragging && e.touches[0]) pointerToPct(e.touches[0].clientX); }, { passive: true });
      window.addEventListener("touchend", function () { dragging = false; });
    }

    document.querySelectorAll("[data-currency]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        STATE.currency = btn.getAttribute("data-currency");
        renderPricing();
        renderPricingDecisionHub();
      });
    });

    var radarWrap = document.getElementById("talent-radar-wrap");
    if (radarWrap) {
      radarWrap.addEventListener("click", function (e) {
        var node = e.target.closest("[data-radar-select]");
        if (!node) return;
        STATE.activeRadarDomain = node.getAttribute("data-radar-select");
        renderTalentRadar();
      });
    }

    var decisionHub = document.getElementById("pricing-decision-hub");
    if (decisionHub) {
      decisionHub.addEventListener("click", function (e) {
        var kBtn = e.target.closest("[data-calc-kids]");
        if (kBtn) {
          STATE.calcKids = Number(kBtn.getAttribute("data-calc-kids"));
          renderPricingDecisionHub();
          return;
        }
        var aBtn = e.target.closest("[data-calc-apps]");
        if (aBtn) {
          STATE.calcApps = aBtn.getAttribute("data-calc-apps");
          renderPricingDecisionHub();
        }
      });
    }
  }

  /* =========================================================
     5. Standalone /redeem & /posters Controllers
     ========================================================= */
  function applyPromoCode(raw) {
    var normalized = String(raw || "").trim().toUpperCase();
    var input = document.getElementById("redeem-code-input");
    var errEl = document.getElementById("redeem-error");
    var benefitEl = document.getElementById("redeem-benefit-card");
    var linkEl = document.getElementById("redeem-apple-link");
    var ctaBtn = document.getElementById("redeem-cta-btn");
    var qrSvg = document.getElementById("redeem-qr-svg");

    if (input) input.value = normalized;
    var formatOk = /^[A-Z0-9]{1,12}$/.test(normalized);
    STATE.redeem.code = normalized;
    STATE.redeem.valid = formatOk;

    if (!formatOk) {
      var errMsg = t("redeem.invalidError");
      if (errEl) { errEl.textContent = errMsg; errEl.hidden = false; }
      if (ctaBtn) ctaBtn.disabled = true;
      if (linkEl) linkEl.textContent = "—";
      if (benefitEl) benefitEl.innerHTML = '<strong style="color:#991B1B;">' + escHtml(errMsg) + "</strong>";
      renderQrSvg(qrSvg, "");
      if (qrSvg) qrSvg.hidden = true;
      return;
    }

    if (errEl) { errEl.hidden = true; errEl.textContent = ""; }
    var nextStepEl = document.getElementById("redeem-next-step");
    if (nextStepEl) nextStepEl.hidden = true;
    if (ctaBtn) ctaBtn.disabled = false;
    if (!redeemAppId()) {
      /* 上架前不產生假兌換連結/QR，明確提示保留優惠碼 */
      if (linkEl) linkEl.textContent = t("redeem.notice");
      if (benefitEl) {
        benefitEl.innerHTML =
          "<strong>" + escHtml(normalized) + "</strong>" +
          '<p style="font-size:0.95rem; font-weight:700; color:#312E81;">' + escHtml(t("redeem.keepCode")) + "</p>";
      }
      if (qrSvg) qrSvg.hidden = true;
      return;
    }
    var appleUrl =
      DATA.meta.appleRedeemBase +
      "&id=" + encodeURIComponent(redeemAppId()) +
      "&code=" + encodeURIComponent(normalized);

    if (linkEl) linkEl.textContent = appleUrl;
    if (benefitEl) {
      benefitEl.innerHTML =
        "<strong>" + escHtml(normalized) + "</strong>" +
        '<p style="font-size:0.95rem; font-weight:700; color:#312E81;">' + escHtml(t("redeem.genericBenefit")) + "</p>";
    }
    if (qrSvg) qrSvg.hidden = false;
    renderQrSvg(qrSvg, appleUrl);
  }

  function renderRedeemStatic() {
    var stepsEl = document.getElementById("redeem-steps-grid");
    if (stepsEl) {
      stepsEl.innerHTML = DATA.promoCodes.redeemSteps
        .map(function (s) {
          return (
            '<div class="redeem-step-card">' +
            '  <div style="font-size:0.8rem; font-weight:800; color:var(--indigo); margin-bottom:4px;">' + escHtml(t("redeem.stepPrefix")) + s.step + "</div>" +
            '  <strong style="display:block; margin-bottom:4px;">' + escHtml(L(s.title)) + "</strong>" +
            '  <p style="font-size:0.86rem; color:var(--text-muted);">' + escHtml(L(s.desc)) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function initRedeem() {
    var form = document.getElementById("redeem-form");
    var input = document.getElementById("redeem-code-input");
    if (!form) return;

    var params = parseQueryParams();
    if (params.utmSource) STATE.redeem.utmSource = params.utmSource;

    renderRedeemStatic();
    if (params.code) applyPromoCode(params.code);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      applyPromoCode(input ? input.value : "");
    });

  }

  function renderPostersGallery() {
    var grid = document.getElementById("posters-gallery-grid");
    if (!grid || !DATA.posters) return;

    document.querySelectorAll("[data-poster-app]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-poster-app") === STATE.posters.appFilter);
    });
    document.querySelectorAll("[data-poster-ratio]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-poster-ratio") === STATE.posters.ratioFilter);
    });

    var items = DATA.posters.filter(function (p) {
      return p.lang === STATE.lang &&
        (STATE.posters.appFilter === "all" || p.app === STATE.posters.appFilter) &&
        (STATE.posters.ratioFilter === "all" || p.ratio === STATE.posters.ratioFilter);
    });

    grid.innerHTML = items
      .map(function (p) {
        var title = L(p.title);
        var ratioBadge = p.ratio === "16x9" ? "16:9" : "9:16";
        var appTag = p.app === "kaispeak" ? "🎙️ KaiSpeak" : "🕺 KaiDance";
        return (
          '<article class="poster-card">' +
          '  <button type="button" class="poster-thumb-btn" data-open-poster="' + escHtml(p.id) + '" aria-label="' + escHtml(title) + '">' +
          '    <img src="' + escHtml(p.src) + '" alt="' + escHtml(title) + '" class="poster-thumb-img" loading="lazy">' +
          "  </button>" +
          '  <div class="poster-card-meta">' +
          '    <div class="badge-strip">' +
          '      <span class="media-badge" style="background:#EEF2FF; color:#3730A3;">' + appTag + " · " + ratioBadge + "</span>" +
          '      <span class="media-badge media-badge--actual" data-badge-type="actual">' + escHtml(t("badges.actual")) + "</span>" +
          '      <span class="media-badge media-badge--sim" data-badge-type="sim">' + escHtml(t("badges.simulated")) + "</span>" +
          "    </div>" +
          '    <strong style="font-size:0.96rem;">' + escHtml(title) + "</strong>" +
          '    <div style="display:flex; gap:8px; flex-wrap:wrap;">' +
          '      <button type="button" class="btn btn-outline btn-sm" data-open-poster="' + escHtml(p.id) + '">' + escHtml(t("posters.viewFull")) + "</button>" +
          '      <a href="' + escHtml(p.src) + '" download class="btn btn-primary btn-sm">' + escHtml(t("posters.downloadJpg")) + "</a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function initPosters() {
    var appBar = document.getElementById("poster-app-filters");
    var ratioBar = document.getElementById("poster-ratio-filters");
    var grid = document.getElementById("posters-gallery-grid");
    var lightbox = document.getElementById("poster-lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbTitle = document.getElementById("lightbox-title");
    var lbDl = document.getElementById("lightbox-download-link");
    var lbClose = document.getElementById("lightbox-close-btn");

    if (appBar) {
      appBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-poster-app]");
        if (!btn) return;
        STATE.posters.appFilter = btn.getAttribute("data-poster-app");
        renderPostersGallery();
      });
    }
    if (ratioBar) {
      ratioBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-poster-ratio]");
        if (!btn) return;
        STATE.posters.ratioFilter = btn.getAttribute("data-poster-ratio");
        renderPostersGallery();
      });
    }
    if (grid && lightbox) {
      grid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-open-poster]");
        if (!btn) return;
        var p = DATA.posters.find(function (x) { return x.id === btn.getAttribute("data-open-poster"); });
        if (!p) return;
        if (lbImg) { lbImg.src = p.src; lbImg.alt = L(p.title); }
        if (lbTitle) lbTitle.textContent = L(p.title);
        if (lbDl) lbDl.href = p.src;
        lightbox.hidden = false;
      });
    }
    if (lbClose && lightbox) lbClose.addEventListener("click", function () { lightbox.hidden = true; });
    if (lightbox) {
      lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.hidden = true; });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) lightbox.hidden = true; });
    }
  }

  /* =========================================================
     6. Global Language Switcher & Bootstrap
     ========================================================= */
  /* =========================================================
     6. Tutorials Center & Adaptive 16:9 / 9:16 Video Lightbox (v2.6.0)
     ========================================================= */
  function getTutorialList() {
    return DATA.TUTORIAL_VIDEOS || [];
  }

  function renderTutorialModalContent(item) {
    var list = getTutorialList();
    var idx = list.findIndex(function (x) { return x.id === item.id; });
    var isIpadPortrait = item.aspect === "3:4";
    var isPhonePortrait = item.aspect === "9:16";
    var isDance = item.app === "kaidance";
    var useIphone = isDance && STATE.danceDevice === "iphone" && item.iphoneVideo;
    var videoSrc = useIphone ? item.iphoneVideo : item.video;
    var posterSrc = useIphone ? item.iphonePoster : item.poster;

    var bodyEl = document.getElementById("tut-modal-body");
    var stageEl = document.getElementById("tut-video-stage");
    var videoEl = document.getElementById("tut-modal-video");
    var badgeEl = document.getElementById("tut-modal-badge");
    var titleEl = document.getElementById("tut-modal-title");
    var subEl = document.getElementById("tut-modal-subtitle");
    var stepsEl = document.getElementById("tut-modal-steps");
    var counterEl = document.getElementById("tut-modal-counter");
    var devToggle = document.getElementById("tut-modal-device-toggle");

    if (bodyEl) {
      bodyEl.className = isIpadPortrait ? "tut-modal-body--3x4" : isPhonePortrait ? "tut-modal-body--9x16" : "tut-modal-body--16x9";
    }
    if (stageEl) {
      stageEl.className = isIpadPortrait ? "tut-video-stage tut-video-stage--3x4" : isPhonePortrait ? "tut-video-stage tut-video-stage--9x16" : "tut-video-stage tut-video-stage--16x9";
    }
    if (devToggle) {
      devToggle.hidden = !isDance;
      devToggle.querySelectorAll("[data-dance-device]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-dance-device") === STATE.danceDevice);
      });
    }
    if (badgeEl) {
      badgeEl.textContent = isDance
        ? L(item.badge) + " · " + (useIphone ? t("tutorials.deviceIphone") : t("tutorials.deviceIpad"))
        : L(item.badge) + " · " + t("tutorials.speakDevicePill");
    }
    if (titleEl) titleEl.textContent = L(item.title);
    if (subEl) subEl.textContent = L(item.subtitle);
    if (counterEl) counterEl.textContent = (idx + 1) + " / " + list.length;
    if (stepsEl) {
      stepsEl.innerHTML = (item.steps || [])
        .map(function (st, i) {
          return '<li><span class="tut-step-num">' + (i + 1) + "</span><span>" + escHtml(L(st)) + "</span></li>";
        })
        .join("");
    }
    if (videoEl) {
      try { videoEl.pause(); } catch (_) {}
      videoEl.setAttribute("poster", posterSrc);
      if (videoEl.getAttribute("src") !== videoSrc) {
        videoEl.setAttribute("src", videoSrc);
        videoEl.load();
      }
      var p = videoEl.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }
  }

  function openTutorialModal(id) {
    var modal = document.getElementById("tutorial-lightbox-modal");
    var list = getTutorialList();
    var item = list.find(function (x) { return x.id === id; }) || list[0];
    if (!modal || !item) return;
    stopAllAudio(true);
    STATE.activeTutorialId = item.id;
    modal.hidden = false;
    renderTutorialModalContent(item);
  }

  function closeTutorialModal() {
    var modal = document.getElementById("tutorial-lightbox-modal");
    var videoEl = document.getElementById("tut-modal-video");
    if (videoEl) {
      try { videoEl.pause(); } catch (_) {}
    }
    if (modal) modal.hidden = true;
    STATE.activeTutorialId = null;
  }

  function stepTutorialModal(delta) {
    var list = getTutorialList();
    if (!list.length) return;
    var cur = list.findIndex(function (x) { return x.id === STATE.activeTutorialId; });
    var nextIdx = ((cur < 0 ? 0 : cur) + delta + list.length) % list.length;
    STATE.activeTutorialId = list[nextIdx].id;
    renderTutorialModalContent(list[nextIdx]);
  }

  function initTutorialLightbox() {
    var modal = document.getElementById("tutorial-lightbox-modal");
    if (!modal) return;
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-open-tutorial]");
      if (trigger) {
        openTutorialModal(trigger.getAttribute("data-open-tutorial"));
        return;
      }
      var devBtn = e.target.closest("[data-dance-device]");
      if (devBtn) {
        STATE.danceDevice = devBtn.getAttribute("data-dance-device");
        if (document.body && document.body.dataset.page === "tutorials") {
          renderTutorialsPage();
        }
        if (STATE.activeTutorialId) {
          var activeItem = getTutorialList().find(function (x) { return x.id === STATE.activeTutorialId; });
          if (activeItem) renderTutorialModalContent(activeItem);
        }
      }
    });
    var closeBtn = document.getElementById("tut-modal-close");
    var prevBtn = document.getElementById("tut-modal-prev");
    var nextBtn = document.getElementById("tut-modal-next");
    if (closeBtn) closeBtn.addEventListener("click", closeTutorialModal);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepTutorialModal(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepTutorialModal(1); });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeTutorialModal();
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") closeTutorialModal();
      else if (e.key === "ArrowLeft") stepTutorialModal(-1);
      else if (e.key === "ArrowRight") stepTutorialModal(1);
    });
  }

  function buildTutorialCardHtml(item) {
    var isIpadPortrait = item.aspect === "3:4";
    var isDance = item.app === "kaidance";
    var useIphone = isDance && STATE.danceDevice === "iphone" && item.iphonePoster;
    var posterSrc = useIphone ? item.iphonePoster : item.poster;
    var cardCls = isDance ? "tutorial-card tutorial-card--dance" : "tutorial-card";
    var wrapCls = isIpadPortrait ? "tutorial-poster-wrap tutorial-poster-wrap--3x4" : "tutorial-poster-wrap tutorial-poster-wrap--16x9";
    var aspectLabel = isIpadPortrait
      ? t("tutorials.speakDevicePill")
      : (useIphone ? t("tutorials.deviceIphone") : t("tutorials.deviceIpad")) + " · 16:9";
    var stepsHtml = (item.steps || [])
      .map(function (st, i) { return "<li>" + (i + 1) + ". " + escHtml(L(st)) + "</li>"; })
      .join("");
    return (
      '<button type="button" class="' + cardCls + '" data-open-tutorial="' + escHtml(item.id) + '">' +
      '  <div class="' + wrapCls + '">' +
      '    <img src="' + escHtml(posterSrc) + '" alt="' + escHtml(L(item.title)) + '" class="tutorial-poster-img" loading="lazy">' +
      '    <span class="tutorial-aspect-pill">' + escHtml(aspectLabel) + "</span>" +
      '    <span class="tutorial-play-fab" aria-hidden="true">▶</span>' +
      '    <span class="tutorial-duration-pill">' + escHtml(item.duration) + "</span>" +
      "  </div>" +
      '  <div class="tutorial-card-body">' +
      '    <span class="media-badge" style="align-self:flex-start; background:#F1F5F9; color:#334155;">' + escHtml(L(item.badge)) + "</span>" +
      '    <strong class="tutorial-card-title">' + escHtml(L(item.title)) + "</strong>" +
      '    <p class="tutorial-card-sub">' + escHtml(L(item.subtitle)) + "</p>" +
      '    <ul class="tutorial-steps-mini">' + stepsHtml + "</ul>" +
      "  </div>" +
      "</button>"
    );
  }

  function buildUpcomingPreviewCardHtml(item) {
    return (
      '<article class="tutorial-card tutorial-card--upcoming">' +
      '  <div class="tutorial-poster-wrap tutorial-poster-wrap--16x9">' +
      '    <img src="' + escHtml(item.image) + '" alt="' + escHtml(L(item.title)) + '" class="tutorial-poster-img" loading="lazy">' +
      '    <span class="tutorial-aspect-pill" style="background:#FEF3C7; color:#B45309;">' + escHtml(t("tutorials.comingSoonBadge")) + "</span>" +
      "  </div>" +
      '  <div class="tutorial-card-body">' +
      '    <strong class="tutorial-card-title">' + escHtml(L(item.title)) + "</strong>" +
      '    <p class="tutorial-card-sub">' + escHtml(L(item.desc)) + "</p>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderTutorialsPage() {
    var root = document.getElementById("tutorials-sections-root");
    if (!root) return;
    var list = getTutorialList();
    var subBar = document.getElementById("tut-sub-filters");
    if (subBar) subBar.hidden = STATE.tutFilterApp !== "all" && STATE.tutFilterApp !== "kaispeak";

    document.querySelectorAll("[data-tut-app]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tut-app") === STATE.tutFilterApp);
    });
    document.querySelectorAll("[data-tut-sub]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tut-sub") === STATE.tutFilterSub);
    });

    var html = "";
    if (STATE.tutFilterApp === "all" || STATE.tutFilterApp === "kaidance") {
      var danceItems = list.filter(function (x) { return x.app === "kaidance"; });
      html +=
        '<section id="kaidance" class="tutorials-group-block">' +
        '  <div class="tutorials-group-head">' +
        '    <h2 style="font-size:1.28rem;">' + escHtml(t("tutorials.danceHeading")) + "</h2>" +
        '    <div class="device-switch-bar" role="group" aria-label="KaiDance Device Switcher">' +
        '      <button type="button" class="device-switch-btn' + (STATE.danceDevice === "ipad" ? " is-active" : "") + '" data-dance-device="ipad">' + escHtml(t("tutorials.deviceIpad")) + "</button>" +
        '      <button type="button" class="device-switch-btn' + (STATE.danceDevice === "iphone" ? " is-active" : "") + '" data-dance-device="iphone">' + escHtml(t("tutorials.deviceIphone")) + "</button>" +
        "    </div>" +
        "  </div>" +
        '  <div class="tutorials-grid--16x9">' + danceItems.map(buildTutorialCardHtml).join("") + "</div>" +
        "</section>";
    }

    if (STATE.tutFilterApp === "all" || STATE.tutFilterApp === "kaispeak") {
      var groups = [
        { key: "core", heading: t("tutorials.speakCoreHeading") },
        { key: "islands", heading: t("tutorials.speakIslandsHeading") },
        { key: "honor", heading: t("tutorials.speakHonorHeading") }
      ];
      html += '<section id="kaispeak">';
      groups.forEach(function (g) {
        if (STATE.tutFilterSub !== "all" && STATE.tutFilterSub !== g.key) return;
        var items = list.filter(function (x) { return x.app === "kaispeak" && x.category === g.key; });
        if (!items.length) return;
        html +=
          '<div class="tutorials-group-block">' +
          '  <div class="tutorials-group-head">' +
          '    <h2 style="font-size:1.22rem;">' + escHtml(g.heading) + "</h2>" +
          '    <span class="media-badge" style="background:#EEF2FF; color:#4338CA;">' + escHtml(t("tutorials.speakDevicePill")) + "</span>" +
          "  </div>" +
          '  <div class="tutorials-grid--3x4">' + items.map(buildTutorialCardHtml).join("") + "</div>" +
          "</div>";
      });
      html += "</section>";
    }

    var previews = DATA.UPCOMING_TUTORIAL_PREVIEWS || {};
    if ((STATE.tutFilterApp === "all" || STATE.tutFilterApp === "kaidraw") && previews.kaidraw) {
      html +=
        '<section id="kaidraw" class="tutorials-group-block">' +
        '  <div class="tutorials-group-head">' +
        '    <div style="display:flex; align-items:center; gap:10px;">' +
        '      <img src="./assets/previews/kaidraw_logo.png" alt="KaiDraw Logo" style="width:40px; height:40px; border-radius:10px; object-fit:contain;">' +
        '      <h2 style="font-size:1.22rem;">' + escHtml(t("tutorials.drawHeading")) + "</h2>" +
        "    </div>" +
        '    <span class="media-badge" style="background:#FFEDD5; color:#C2410C;">' + escHtml(t("tutorials.comingSoonBadge")) + "</span>" +
        "  </div>" +
        '  <div class="tutorials-grid--16x9">' + previews.kaidraw.map(buildUpcomingPreviewCardHtml).join("") + "</div>" +
        "</section>";
    }

    if ((STATE.tutFilterApp === "all" || STATE.tutFilterApp === "kaipiano") && previews.kaipiano) {
      html +=
        '<section id="kaipiano" class="tutorials-group-block">' +
        '  <div class="tutorials-group-head">' +
        '    <div style="display:flex; align-items:center; gap:10px;">' +
        '      <img src="./assets/previews/kaipiano_logo.png" alt="KaiPiano Logo" style="width:40px; height:40px; border-radius:10px; object-fit:contain; background:#0F172A; padding:3px;">' +
        '      <h2 style="font-size:1.22rem;">' + escHtml(t("tutorials.pianoHeading")) + "</h2>" +
        "    </div>" +
        '    <span class="media-badge" style="background:#D1FAE5; color:#047857;">' + escHtml(t("tutorials.comingSoonBadge")) + "</span>" +
        "  </div>" +
        '  <div class="tutorials-grid--16x9">' + previews.kaipiano.map(buildUpcomingPreviewCardHtml).join("") + "</div>" +
        "</section>";
    }

    root.innerHTML = html;

    if (STATE.activeTutorialId) {
      var activeItem = list.find(function (x) { return x.id === STATE.activeTutorialId; });
      if (activeItem) renderTutorialModalContent(activeItem);
    }
  }

  function initTutorialsPage() {
    var appFilters = document.getElementById("tut-app-filters");
    if (appFilters) {
      appFilters.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tut-app]");
        if (!b) return;
        STATE.tutFilterApp = b.getAttribute("data-tut-app");
        renderTutorialsPage();
      });
    }
    var subFilters = document.getElementById("tut-sub-filters");
    if (subFilters) {
      subFilters.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tut-sub]");
        if (!b) return;
        STATE.tutFilterSub = b.getAttribute("data-tut-sub");
        renderTutorialsPage();
      });
    }
  }

  function renderAll() {
    applyI18n();
    var pageType = document.body && document.body.dataset.page;
    if (pageType === "home") {
      renderKaiSpeakSampler();
      renderArChallengeStickman();
      updateArSplit(STATE.arSplitPct);
      renderKaiDanceMusic();
      renderFutureUniverse();
      renderSafetyShield();
      renderPricing();
      renderPricingDecisionHub();
      renderTalentRadar();
      renderRoadmapGuide();
      renderBrandPortal();
      renderCarousel("kaispeak");
      renderCarousel("kaidance");
      renderCarousel("kaidraw");
      renderCarousel("kaipiano");
    } else if (pageType === "redeem") {
      renderRedeemStatic();
      if (STATE.redeem.code) applyPromoCode(STATE.redeem.code);
    } else if (pageType === "posters") {
      renderPostersGallery();
    } else if (pageType === "tutorials") {
      document.title = t("pageTitle.tutorials");
      renderTutorialsPage();
    }
  }

  function initLangToggle() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang-btn");
        if (nextLang !== "zh-Hant-TW" && nextLang !== "en-US") return;
        STATE.lang = nextLang;
        STATE.currency = nextLang === "en-US" ? "USD" : "TWD";
        safeSetStorage("kaiquest_lang", nextLang);
        renderAll();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangToggle();
    initModalsAndGate();
    var pageType = document.body && document.body.dataset.page;
    if (pageType === "home") {
      initHomeInteractions();
      initCarousels();
      initBrandPortal();
      initTutorialLightbox();
    } else if (pageType === "redeem") initRedeem();
    else if (pageType === "posters") initPosters();
    else if (pageType === "tutorials") {
      initTutorialsPage();
      initTutorialLightbox();
    }
    renderAll();
  });

  window.addEventListener("beforeunload", function () {
    stopAllAudio(true);
  });
})();
