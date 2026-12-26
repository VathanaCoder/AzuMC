/* AzuMC announcements — maintained by VATHANA. */
(function () {
  "use strict";
  if (window.__AZUMC_ANNOUNCEMENTS_V2__) return;
  window.__AZUMC_ANNOUNCEMENTS_V2__ = true;

  /* Add new posts at the top. Give every post a new, unique id. */
  var ITEMS = [
    {
      id: "announcements-launch-2026",
      type: "Website update",
      date: "2026-12-26",
      title: "We added Announcements",
      summary: "A new place to see what's new on AzuMC.",
      body: "We added the Announcements feature to AzuMC! Check this panel for website news, new mod releases, development progress, and upcoming updates.",
      status: "New"
    },
    {
      id: "announcement-scroll-test-1",
      type: "Scroll test",
      date: "2026-12-26",
      title: "Test announcement 1 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 1. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-2",
      type: "Scroll test",
      date: "2026-12-25",
      title: "Test announcement 2 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 2. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-3",
      type: "Scroll test",
      date: "2026-12-24",
      title: "Test announcement 3 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 3. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-4",
      type: "Scroll test",
      date: "2026-12-23",
      title: "Test announcement 4 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 4. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-5",
      type: "Scroll test",
      date: "2026-12-22",
      title: "Test announcement 5 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 5. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-6",
      type: "Scroll test",
      date: "2026-12-21",
      title: "Test announcement 6 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 6. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-7",
      type: "Scroll test",
      date: "2026-12-20",
      title: "Test announcement 7 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 7. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-8",
      type: "Scroll test",
      date: "2026-12-19",
      title: "Test announcement 8 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 8. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-9",
      type: "Scroll test",
      date: "2026-12-18",
      title: "Test announcement 9 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 9. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    },
    {
      id: "announcement-scroll-test-10",
      type: "Scroll test",
      date: "2026-12-17",
      title: "Test announcement 10 of 10",
      summary: "This is a test item to check scrolling inside the Announcements window.",
      body: "Test announcement 10. This is placeholder content created to test the announcement feed. Swipe up and down inside this window. The homepage behind this panel should remain fixed while this announcement list scrolls.",
      status: "Test"
    }
  ];
  var STORAGE_KEY = "azumc-announcements-read-v2";
  var read = loadRead();
  var panel = null;
  var trigger = null;
  var savedScrollY = 0;
  var savedHtmlOverflow = "";
  var savedBodyOverflow = "";
  var inertElements = [];

  function loadRead() {
    try {
      var value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(value) ? value : []);
    } catch (e) { return new Set(); }
  }
  function saveRead() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(read))); } catch (e) {}
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function dateText(value) {
    var d = new Date(value + "T12:00:00");
    return isNaN(d.getTime()) ? value : d.toLocaleDateString(undefined, {year:"numeric",month:"short",day:"numeric"});
  }
  function unread() { return ITEMS.filter(function (item) { return !read.has(item.id); }).length; }
  function updateDot() {
    var dot = document.querySelector("[data-announcement-dot]");
    if (!dot) return;
    dot.classList.toggle("is-unread", unread() > 0);
    dot.classList.toggle("is-read", unread() === 0);
    dot.setAttribute("title", unread() ? unread() + " unread announcements" : "All announcements read");
  }
  function listMarkup() {
    if (!ITEMS.length) return '<div class="announcement-empty"><span>✦</span><strong>You are all caught up</strong><p>New AzuMC updates will appear here.</p></div>';
    return '<div class="announcement-list">' + ITEMS.slice().sort(function(a,b){return b.date.localeCompare(a.date);}).map(function(item) {
      return '<button type="button" class="announcement-item '+(read.has(item.id)?"is-read":"is-unread")+'" data-announcement-item="'+esc(item.id)+'">'+
        '<span class="announcement-item-dot" aria-hidden="true"></span><span class="announcement-item-main">'+
        '<span class="announcement-meta">'+esc(item.type)+' · '+esc(dateText(item.date))+'</span><strong>'+esc(item.title)+'</strong><span>'+esc(item.summary)+'</span></span><span class="announcement-chevron" aria-hidden="true">›</span></button>';
    }).join("") + '</div>';
  }
  function updateFooter() {
    var count = panel && panel.querySelector("[data-announcement-count]");
    if (count) count.textContent = unread() ? unread() + " unread" : "All caught up";
  }
  function renderList() {
    var content = panel.querySelector("[data-announcement-content]");
    content.innerHTML = listMarkup();
    updateFooter();
    updateDot();
  }
  function showDetail(id) {
    var item = ITEMS.find(function(entry){return entry.id===id;});
    if (!item) return;
    read.add(id); saveRead(); updateDot();
    panel.querySelector("[data-announcement-content]").innerHTML =
      '<button type="button" class="announcement-back" data-announcement-back>‹ All announcements</button>'+
      '<article class="announcement-detail"><span class="announcement-tag">'+esc(item.type)+'</span>'+
      '<p class="announcement-meta">'+esc(dateText(item.date))+' · '+esc(item.status||"Update")+'</p>'+
      '<h3>'+esc(item.title)+'</h3><p class="announcement-summary">'+esc(item.summary)+'</p>'+
      '<div class="announcement-body">'+esc(item.body).replace(/\n/g,"<br>")+'</div></article>';
    updateFooter();
  }
  function buildPanel() {
    if (panel) return;
    panel = document.createElement("div");
    panel.className = "announcement-panel";
    panel.hidden = true;
    panel.innerHTML = '<button class="announcement-backdrop" type="button" data-announcement-close aria-label="Close announcements"></button>'+
      '<section class="announcement-card" role="dialog" aria-modal="true" aria-labelledby="announcement-title">'+
      '<header class="announcement-head"><div><p class="announcement-eyebrow">AZUMC UPDATES</p><h2 id="announcement-title">Announcements</h2><p class="announcement-subtitle">News, releases and what is coming next.</p></div>'+
      '<button class="announcement-close" type="button" data-announcement-close aria-label="Close">×</button></header>'+
      '<div class="announcement-content" data-announcement-content></div>'+
      '<footer class="announcement-foot"><button type="button" class="announcement-mark" data-announcement-mark>Mark all as read</button><span data-announcement-count></span></footer></section>';
    document.body.appendChild(panel);
    panel.addEventListener("click", function(event) {
      var close = event.target.closest("[data-announcement-close]");
      if (close) { closePanel(); return; }
      var post = event.target.closest("[data-announcement-item]");
      if (post) { showDetail(post.getAttribute("data-announcement-item")); return; }
      if (event.target.closest("[data-announcement-back]")) { renderList(); return; }
      if (event.target.closest("[data-announcement-mark]")) {
        ITEMS.forEach(function(item){read.add(item.id);});
        saveRead(); renderList();
      }
    });
  }
  function openPanel(button) {
    buildPanel();
    trigger = button;
    renderList();
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    panel.hidden = false;
    inertElements = Array.from(document.body.children).filter(function(el) { return el !== panel; });
    inertElements.forEach(function(el) { el.inert = true; el.setAttribute("aria-hidden", "true"); });
    document.documentElement.classList.add("announcement-open");
    document.body.classList.add("announcement-open");
    savedHtmlOverflow = document.documentElement.style.overflow;
    savedBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = "-" + savedScrollY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    button.setAttribute("aria-expanded","true");
    var close = panel.querySelector(".announcement-close");
    if (close) close.focus();
  }
  function closePanel() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    inertElements.forEach(function(el) { el.inert = false; el.removeAttribute("aria-hidden"); });
    inertElements = [];
    document.documentElement.classList.remove("announcement-open");
    document.body.classList.remove("announcement-open");
    document.documentElement.style.overflow = savedHtmlOverflow;
    document.body.style.overflow = savedBodyOverflow;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, savedScrollY);
    if (trigger) { trigger.setAttribute("aria-expanded","false"); trigger.focus(); }
  }
  /* Bind directly to the actual header button after this file loads. */
  function bind() {
    var buttons = document.querySelectorAll("[data-announcements-open]");
    buttons.forEach(function(button) {
      if (button.getAttribute("data-announcement-bound") === "true") return;
      button.setAttribute("data-announcement-bound","true");
      button.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        if (panel && !panel.hidden) closePanel();
        else openPanel(button);
      });
    });
    updateDot();
  }
  /* Stop touch-drag and wheel gestures from moving the page behind the modal.
     Vertical scrolling remains enabled only inside the announcement content. */
  document.addEventListener("touchmove", function(event) {
    if (!panel || panel.hidden) return;
    var content = event.target.closest && event.target.closest(".announcement-content");
    if (!content) { event.preventDefault(); return; }
    if (content.scrollHeight <= content.clientHeight) event.preventDefault();
  }, {passive:false, capture:true});
  document.addEventListener("wheel", function(event) {
    if (!panel || panel.hidden) return;
    var content = event.target.closest && event.target.closest(".announcement-content");
    if (!content) { event.preventDefault(); return; }
    if (content.scrollHeight <= content.clientHeight) event.preventDefault();
  }, {passive:false, capture:true});
  document.addEventListener("keydown", function(event){ if(event.key==="Escape") closePanel(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",bind);
  else bind();
})();
