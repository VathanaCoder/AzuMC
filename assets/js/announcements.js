/* AzuMC announcements — edit this list to publish updates. */
(function () {
  "use strict";
  if (window.__AZUMC_ANNOUNCEMENTS__) return;
  window.__AZUMC_ANNOUNCEMENTS__ = true;

  var ITEMS = [
    {
      id: "welcome-2026",
      type: "News",
      date: "2026-12-26",
      title: "AzuMC announcements are here",
      summary: "A new place to follow AzuMC news, releases, and upcoming plans.",
      body: "Welcome to the AzuMC announcements center. Check here for new releases, development progress, important notices, and upcoming features. New posts will appear at the top of this list.",
      status: "Published"
    },
    {
      id: "azu-essential-roadmap",
      type: "Roadmap",
      date: "2026-12-26",
      title: "AZU Essential — upcoming updates",
      summary: "Follow future development plans for AZU Essential.",
      body: "This post is a roadmap placeholder. Update this announcement when the next features and release plans are confirmed.",
      status: "Coming soon"
    }
  ];

  var STORAGE_KEY = "azumc-announcements-read-v1";
  var read = loadRead();
  var activeId = null;
  var panel = null;
  var trigger = null;

  function loadRead() {
    try {
      var value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(value) ? value : []);
    } catch (e) { return new Set(); }
  }
  function saveRead() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(read))); } catch (e) {}
  }
  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function dateLabel(value) {
    var date = new Date(value + "T12:00:00");
    return isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { year:"numeric", month:"short", day:"numeric" });
  }
  function unreadCount() {
    return ITEMS.filter(function (item) { return !read.has(item.id); }).length;
  }
  function updateDot() {
    var dot = document.querySelector("[data-announcement-dot]");
    if (!dot) return;
    dot.classList.toggle("is-unread", unreadCount() > 0);
    dot.classList.toggle("is-read", unreadCount() === 0);
    dot.setAttribute("title", unreadCount() ? unreadCount() + " unread announcements" : "All announcements read");
  }
  function createPanel() {
    if (panel) return panel;
    panel = document.createElement("section");
    panel.className = "announcement-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-label", "AzuMC announcements");
    panel.innerHTML = '<div class="announcement-backdrop" data-announcement-close></div>' +
      '<div class="announcement-card"><div class="announcement-head"><div><p class="eyebrow">AZUMC UPDATES</p><h2>Announcements</h2></div>' +
      '<button class="announcement-close" type="button" data-announcement-close aria-label="Close announcements">×</button></div>' +
      '<div class="announcement-content" data-announcement-content></div>' +
      '<div class="announcement-foot"><button type="button" class="announcement-mark" data-announcement-mark>Mark all as read</button><span data-announcement-count></span></div></div>';
    document.body.appendChild(panel);
    panel.addEventListener("click", function (event) {
      var close = event.target.closest("[data-announcement-close]");
      if (close) { closePanel(); return; }
      var item = event.target.closest("[data-announcement-item]");
      if (item) { showDetail(item.getAttribute("data-announcement-item")); return; }
      if (event.target.closest("[data-announcement-back]")) { activeId = null; render(); return; }
      if (event.target.closest("[data-announcement-mark]")) {
        ITEMS.forEach(function (entry) { read.add(entry.id); });
        saveRead(); activeId = null; render(); updateDot();
      }
    });
    return panel;
  }
  function listHTML() {
    if (!ITEMS.length) return '<div class="announcement-empty"><span>✦</span><strong>You are all caught up</strong><p>New AzuMC updates will appear here.</p></div>';
    return '<div class="announcement-list">' + ITEMS.slice().sort(function (a,b) { return b.date.localeCompare(a.date); }).map(function (item) {
      return '<button type="button" class="announcement-item ' + (read.has(item.id) ? "is-read" : "is-unread") + '" data-announcement-item="' + escapeHTML(item.id) + '">' +
        '<span class="announcement-item-dot" aria-hidden="true"></span><span class="announcement-item-main"><span class="announcement-meta">' + escapeHTML(item.type) + ' · ' + escapeHTML(dateLabel(item.date)) + '</span>' +
        '<strong>' + escapeHTML(item.title) + '</strong><span>' + escapeHTML(item.summary) + '</span></span><span class="announcement-chevron" aria-hidden="true">›</span></button>';
    }).join("") + '</div>';
  }
  function showDetail(id) {
    var item = ITEMS.find(function (entry) { return entry.id === id; });
    if (!item) return;
    activeId = id;
    read.add(id); saveRead(); updateDot();
    var content = panel.querySelector("[data-announcement-content]");
    content.innerHTML = '<button type="button" class="announcement-back" data-announcement-back>‹ All announcements</button>' +
      '<article class="announcement-detail"><span class="announcement-tag">' + escapeHTML(item.type) + '</span><p class="announcement-meta">' + escapeHTML(dateLabel(item.date)) + ' · ' + escapeHTML(item.status || "Update") + '</p>' +
      '<h3>' + escapeHTML(item.title) + '</h3><p class="announcement-summary">' + escapeHTML(item.summary) + '</p><div class="announcement-body">' + escapeHTML(item.body).replace(/\n/g, "<br>") + '</div></article>';
    updateCount();
  }
  function updateCount() {
    var count = panel && panel.querySelector("[data-announcement-count]");
    if (count) count.textContent = unreadCount() ? unreadCount() + " unread" : "All caught up";
  }
  function render() {
    var content = panel.querySelector("[data-announcement-content]");
    if (content) content.innerHTML = listHTML();
    updateCount(); updateDot();
  }
  function openPanel(button) {
    trigger = button;
    createPanel();
    activeId = null; render();
    panel.hidden = false;
    button.setAttribute("aria-expanded", "true");
    document.body.classList.add("announcement-open");
    var close = panel.querySelector(".announcement-close");
    if (close) close.focus();
  }
  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("announcement-open");
    if (trigger) { trigger.setAttribute("aria-expanded", "false"); trigger.focus(); }
  }
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-announcements-open]");
    if (button) { if (panel && !panel.hidden) closePanel(); else openPanel(button); }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePanel();
  });
  updateDot();
})();
