(()=>{
const ENDPOINT = "https://gvpbolcmawwjufuvjmqa.supabase.co/functions/v1/site-attribution";

function uuid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    const v = c === "x" ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function safeHost(value) {
  if (!value) return null;
  try { return new URL(value).hostname || null; } catch { return null; }
}

function siteArea(path) {
  if (path.startsWith("/store")) return "store";
  if (path.startsWith("/investigations") || path === "/the-broken-chain/" || path.startsWith("/the-broken-chain")) return "investigation";
  if (location.hostname.startsWith("observatory.") || path.startsWith("/observatory")) return "observatory";
  return "main";
}

function readTouch() {
  const q = new URLSearchParams(location.search);
  const ref = document.referrer;
  const rawRefHost = safeHost(ref);
  const refHost = rawRefHost && rawRefHost !== location.hostname && rawRefHost !== "consonanceintelligence.com" && !rawRefHost.endsWith(".consonanceintelligence.com") ? rawRefHost : null;
  let source = q.get("utm_source");
  let medium = q.get("utm_medium");
  if (!source && refHost && refHost !== location.hostname && !refHost.endsWith(".consonanceintelligence.com") && refHost !== "consonanceintelligence.com") {
    source = (refHost === "facebook.com" || refHost.endsWith(".facebook.com") || refHost === "fb.com" || refHost.endsWith(".fb.com")) ? "facebook" :
      (refHost === "tiktok.com" || refHost.endsWith(".tiktok.com")) ? "tiktok" :
      (refHost === "google.com" || refHost.endsWith(".google.com")) ? "google" :
      (refHost === "bing.com" || refHost.endsWith(".bing.com")) ? "bing" : refHost;
    medium = medium || "referral";
  }
  if (!source) { source = "direct"; medium = medium || "none"; }
  return {
    referrer_host: refHost,
    source,
    medium,
    campaign: q.get("utm_campaign"),
    content: q.get("utm_content"),
    term: q.get("utm_term")
  };
}

function getSession() {
  try {
    let id = sessionStorage.getItem("consonance_session_id");
    if (!id) {
      id = uuid();
      sessionStorage.setItem("consonance_session_id", id);
      sessionStorage.setItem("consonance_landing_path", safePath(location.href));
    }
    return {
      id,
      landing: safePath(sessionStorage.getItem("consonance_landing_path") || location.href)
    };
  } catch {
    return { id: uuid(), landing: safePath(location.href) };
  }
}

const session = getSession();
const ATTR_KEY = "consonance_first_touch_v1";
const permittedFields = ["referrer_host","source","medium","campaign","content","term"];
function cleanTouch(value) {
  if (!value || typeof value !== "object" || !value.source) return null;
  return Object.fromEntries(permittedFields.map(k => [k, typeof value[k] === "string" ? value[k].slice(0,200) : null]));
}
function getFirstTouch() {
  let stored;
  try { stored = cleanTouch(JSON.parse(sessionStorage.getItem(ATTR_KEY) || "null")); } catch {}
  if (stored) return stored;
  // Recover tagged landing URLs from sessions opened before this version.
  const current = cleanTouch(readTouch());
  let first = current;
  try {
    const landing = new URL(session.landing, location.origin);
    const q = landing.searchParams;
    if (q.get("utm_source")) first = cleanTouch({
      referrer_host: current?.referrer_host, source: q.get("utm_source"),
      medium: q.get("utm_medium"), campaign: q.get("utm_campaign"),
      content: q.get("utm_content"), term: q.get("utm_term")
    });
  } catch {}
  try { sessionStorage.setItem(ATTR_KEY, JSON.stringify(first)); } catch {}
  return first;
}
const firstTouch = getFirstTouch();
function params() { return firstTouch || readTouch(); }
function safePath(value) {
  try {
    const url = new URL(value, location.origin);
    const q = new URLSearchParams();
    for (const k of ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"]) {
      const v = url.searchParams.get(k);
      if (v) q.set(k, v.slice(0,200));
    }
    const path = url.pathname.startsWith("/go/") ? "/go/[redacted]" : url.pathname;
    return path + (q.size ? "?" + q.toString() : "");
  } catch { return "/"; }
}
globalThis.ConsonanceJourney = Object.freeze({
  getAttribution: () => ({...params(), session_id: session.id}),
  intakeReceived: id => {
    if (typeof id === "string" && /^[A-Za-z0-9_-]{8,128}$/.test(id))
      send("intake_received", { intake_id: id });
  }
});
let lastPath = "";
let pageViewId = uuid();

function send(event_name, metadata = {}) {
  const current = location.pathname + location.search;
  const payload = {
    event_name,
    site_area: siteArea(location.pathname),
    landing_path: safePath(session.landing),
    current_path: safePath(current),
    session_id: session.id,
    page_view_id: pageViewId,
    ...params(),
    metadata
  };
  try {
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      credentials: "omit"
    }).catch(() => {});
  } catch {}
}

function trackPage() {
  const current = location.pathname + location.search;
  if (current === lastPath) return;
  lastPath = current;
  pageViewId = uuid();
  send("page_view", { title: document.title });
}

trackPage();

const originalPush = history.pushState;
history.pushState = function(...args) {
  const result = originalPush.apply(this, args);
  queueMicrotask(trackPage);
  return result;
};
const originalReplace = history.replaceState;
history.replaceState = function(...args) {
  const result = originalReplace.apply(this, args);
  queueMicrotask(trackPage);
  return result;
};
addEventListener("popstate", () => queueMicrotask(trackPage));

document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target.closest("a") : null;
  if (!target) return;
  const href = target.getAttribute("href") || "";
  let url;
  try { url = new URL(target.href, location.href); } catch { return; }
  const sameSite = url.hostname === location.hostname ||
    (url.hostname.endsWith("consonanceintelligence.com") && location.hostname.endsWith("consonanceintelligence.com"));
  const isBuy = (sameSite && /^\/store\/api\/purchase\/[a-z0-9-]+\/(book|catalog)(-direct)?$/.test(url.pathname)) || /(^|\.)(stripe\.com|square\.site|squareup\.com|lulu\.com)$/.test(url.hostname) || /\/(checkout|buy|book)\//i.test(url.pathname) || /\b(buy|purchase|checkout)\b/i.test(target.textContent || "");
  const eventName = isBuy ? "purchase_click" : (sameSite ? "internal_click" : "outbound_click");
  send(eventName, {
    href: safePath(url.href),
    host: url.hostname,
    label: (target.textContent || "").trim().slice(0, 160)
  });
}, { capture: true });

})();
