function hubPad(n) { return (n < 10 ? "0" : "") + n; }
function hubLink(l) { return { isLink: true, name: l.name, url: l.url, domain: l.domain, hay: (l.name + " " + l.domain).toLowerCase() }; }
function hubSocial(s) { return { isSocial: true, name: s.name, url: s.url, platform: s.platform, hay: (s.name + " " + s.platform + " " + s.url).toLowerCase() }; }
function hubEmail(email, label, key) { return { isEmail: true, email: email, label: label || "", hasLabel: !!label, key: key, copyValue: email, hay: (email + " " + (label || "")).toLowerCase() }; }
function hubDomain(d, key) { return { isDomain: true, name: d.name, url: d.url, key: key, copyValue: d.name, openLabel: "Open " + d.name, hay: d.name.toLowerCase() }; }

function hubGroups(id) {
  var H = HUB, G = [];
  if (H.tabPeople[id]) {
    H.tabPeople[id].forEach(function (pid) {
      var p = H.people[pid];
      G.push({ isPerson: true, name: p.name, initials: p.initials, domain: p.domain, homeUrl: "https://" + p.domain, items: [] });
      if (p.websites) G.push({ title: "Websites", owner: p.name, items: p.websites.map(hubLink) });
      if (p.profileLinks) G.push({ title: "Profile", owner: p.name, items: p.profileLinks.map(hubLink) });
      if (p.social) G.push({ title: "Social", owner: p.name, items: p.social.map(hubSocial) });
      if (p.emails) G.push({ title: "Contact", owner: p.name, items: p.emails.map(function (e) { return hubEmail(e, "", id + ":" + e); }) });
    });
  } else if (id === "brands") {
    H.brands.forEach(function (c) { G.push({ title: c.title, items: c.links.map(hubLink) }); });
    G.push({ title: "Social channels", items: H.brandSocial.map(hubSocial) });
    G.push({ title: "Brand contacts", items: H.brandEmails.map(function (e) { return hubEmail(e, "", "brands:" + e); }) });
  } else if (id === "education") {
    H.education.forEach(function (s) { G.push({ title: s.title, items: s.links.map(hubLink) }); });
  } else if (id === "directory") {
    G.push({ title: "Root domains", items: H.domains.map(function (d) { return hubDomain(d, "dom:" + d.name); }) });
    G.push({ title: "All inboxes", items: H.allEmails.map(function (e) { return hubEmail(e.email, e.label, "dir:" + e.email); }) });
  } else if (id === "private") {
    G.push({ title: "Private", items: H.privateLinks.map(hubLink) });
  }
  return G;
}

function hubTally(groups) {
  var t = { sites: 0, channels: 0, inboxes: 0, domains: 0, all: 0 };
  groups.forEach(function (g) {
    (g.items || []).forEach(function (it) {
      t.all++;
      if (it.isLink) t.sites++;
      else if (it.isSocial) t.channels++;
      else if (it.isEmail) t.inboxes++;
      else if (it.isDomain) t.domains++;
    });
  });
  return t;
}

function hubSummary(t) {
  var parts = [];
  if (t.sites) parts.push(t.sites + (t.sites === 1 ? " site" : " sites"));
  if (t.channels) parts.push(t.channels + (t.channels === 1 ? " channel" : " channels"));
  if (t.domains) parts.push(t.domains + (t.domains === 1 ? " domain" : " domains"));
  if (t.inboxes) parts.push(t.inboxes + (t.inboxes === 1 ? " inbox" : " inboxes"));
  return parts.join(" · ");
}


(function () {
  var state = { tab: "brands", q: "", copied: null }, timer = null;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var ARROW = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="8 7 17 7 17 16"></polyline></svg>';
  var COPY = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
  var CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  function hubGroupsFor(id) { return hubGroups(id); }

  function computeGroups() {
    var q = state.q.trim().toLowerCase(), groups = [];
    if (q) {
      HUB.tabs.forEach(function (t) {
        hubGroupsFor(t.id).forEach(function (g) {
          if (g.isPerson) return;
          var items = g.items.filter(function (it) { return it.hay.indexOf(q) !== -1; });
          if (items.length) groups.push(Object.assign({}, g, { color: t.color, items: items, context: t.label + (g.owner ? " · " + g.owner : "") }));
        });
      });
    } else {
      groups = hubGroupsFor(state.tab);
    }
    var off = 0, gi = 0, pc = null, n = 0, pal = HUB.palette;
    HUB.tabs.forEach(function (t, i) { if (t.id === state.tab) off = i; });
    return groups.map(function (g) {
      if (g.isPerson) { pc = pal[(off + gi++) % pal.length]; return Object.assign({}, g, { color: pc }); }
      n++;
      return Object.assign({}, g, { num: hubPad(n), color: g.color || pc || pal[(off + gi++) % pal.length] });
    });
  }

  function itemHtml(it) {
    var copyBtn = function () {
      var on = state.copied === it.key;
      return '<button type="button" class="icon-btn' + (on ? " copied" : "") + '" data-copy="' + esc(it.copyValue) + '" data-key="' + esc(it.key) + '" aria-label="' + (on ? "Copied" : "Copy " + esc(it.copyValue)) + '">' + (on ? CHECK : COPY) + "</button>";
    };
    if (it.isLink) return '<a class="row" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer"><span class="row-main"><span class="row-name ellip">' + esc(it.name) + '</span><span class="row-sub ellip">' + esc(it.domain) + "</span></span>" + ARROW + "</a>";
    if (it.isSocial) return '<a class="row" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer"><span class="tag">' + esc(it.platform) + '</span><span class="social-name ellip">' + esc(it.name) + "</span>" + ARROW + "</a>";
    if (it.isEmail) return '<div class="row"><span class="row-main">' + (it.hasLabel ? '<span class="email-label ellip">' + esc(it.label) + "</span>" : "") + '<span class="row-sub ellip" style="font-size:13px">' + esc(it.email) + "</span></span>" + copyBtn() + "</div>";
    if (it.isDomain) return '<div class="row"><span class="row-name mono ellip" style="font-size:15px;flex:1">' + esc(it.name) + '</span><a class="icon-btn" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.openLabel) + '"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="8 7 17 7 17 16"></polyline></svg></a>' + copyBtn() + "</div>";
    return "";
  }

  function renderStats() {
    var sites = 0, channels = 0;
    HUB.tabs.forEach(function (t) { if (t.id === "directory") return; var k = hubTally(hubGroups(t.id)); sites += k.sites; channels += k.channels; });
    var cols = ["#8EDC9F", "#7DB7F2", "#F2A66B", "#E39BE8"];
    var rows = [["Sites", sites], ["Channels", channels], ["Inboxes", HUB.allEmails.length], ["Domains", HUB.domains.length]];
    $("stats").innerHTML = rows.map(function (r, i) { return "<div><dt>" + r[0] + '</dt><dd style="color:' + cols[i] + '">' + r[1] + "</dd></div>"; }).join("");
  }

  function renderTabs() {
    var q = state.q.trim();
    $("tab-bar").innerHTML = HUB.tabs.map(function (t, i) {
      var active = !q && t.id === state.tab;
      return '<button type="button" class="tab' + (active ? " is-active" : "") + '" style="--c:' + t.color + '"' + (active ? ' aria-current="page"' : "") + ' data-tab="' + t.id + '"><span class="num">' + hubPad(i + 1) + '</span><span class="label">' + esc(t.label) + '</span><span class="count">' + hubTally(hubGroups(t.id)).all + "</span></button>";
    }).join("");
  }

  function renderContent() {
    var q = state.q.trim(), groups = computeGroups(), shown = hubTally(groups), cur = HUB.tabs.filter(function (t) { return t.id === state.tab; })[0];
    var head = q ? "Search" : cur.label;
    var summary = q ? shown.all + (shown.all === 1 ? " match" : " matches") + " for “" + q + "”" : hubSummary(shown);
    var html = '<div class="page-head" style="--head:' + (q ? "#151513" : cur.color) + '"><h2>' + esc(head) + "</h2><p>" + esc(summary) + "</p></div>";
    if (q && !groups.length) html += '<div class="empty"><p>Nothing in the hub matches “' + esc(q) + '”.</p><p>Search looks at names, domains and email addresses.</p></div>';
    groups.forEach(function (g) {
      if (g.isPerson) {
        html += '<div class="person" style="--c:' + g.color + '"><span class="avatar" aria-hidden="true" style="background:' + g.color + '">' + esc(g.initials) + '</span><div><h3>' + esc(g.name) + '</h3><a href="' + esc(g.homeUrl) + '" target="_blank" rel="noopener noreferrer" style="color:' + g.color + '">' + esc(g.domain) + "</a></div></div>";
      } else {
        html += '<section class="group" style="--c:' + g.color + '"><div class="group-head"><span class="gnum">' + g.num + "</span><h3>" + esc(g.title) + "</h3>" + (g.context ? '<span class="ctx ellip">' + esc(g.context) + "</span>" : "") + '<span class="gcount">' + g.items.length + '</span></div><div class="items">' + g.items.map(itemHtml).join("") + "</div></section>";
      }
    });
    $("content").innerHTML = html;
    $("clear").hidden = !q;
  }

  function renderAll() { renderTabs(); renderContent(); }

  $("strip").innerHTML = HUB.palette.map(function (c) { return '<span style="background:' + c + '"></span>'; }).join("");
  $("tab-bar").addEventListener("click", function (e) {
    var b = e.target.closest("[data-tab]"); if (!b) return;
    state.tab = b.getAttribute("data-tab"); state.q = ""; $("hub-search").value = ""; renderAll();
  });
  $("hub-search").addEventListener("input", function (e) { state.q = e.target.value; renderAll(); });
  $("clear").addEventListener("click", function () { state.q = ""; $("hub-search").value = ""; renderAll(); $("hub-search").focus(); });
  $("content").addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    try { if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute("data-copy")).catch(function () {}); } catch (err) {}
    clearTimeout(timer); state.copied = b.getAttribute("data-key"); renderContent();
    timer = setTimeout(function () { state.copied = null; renderContent(); }, 1400);
  });

  renderStats(); renderAll();
})();
