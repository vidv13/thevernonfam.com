(function () {
  "use strict";

  var RECIPES = window.RECIPES || {};
  var WEEKS = (window.WEEKS || []).slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  var DAYS = [
    { key: "mon", short: "Mon", long: "Monday" },
    { key: "tue", short: "Tue", long: "Tuesday" },
    { key: "wed", short: "Wed", long: "Wednesday" },
    { key: "thu", short: "Thu", long: "Thursday" },
    { key: "fri", short: "Fri", long: "Friday" },
    { key: "sat", short: "Sat", long: "Saturday" },
    { key: "sun", short: "Sun", long: "Sunday" }
  ];
  var app = document.getElementById("app");
  var ART = window.ART;

  // A cached older index.html doesn't load art.js; fetch the current page once.
  if (!ART) {
    try { if (sessionStorage.getItem("tvf-recipes:reloaded")) return; sessionStorage.setItem("tvf-recipes:reloaded", "1"); } catch (e) { return; }
    location.reload();
    return;
  }

  // ---------- helpers ----------

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function parseDate(iso) {
    var p = iso.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function addDays(d, n) {
    var r = new Date(d);
    r.setDate(r.getDate() + n);
    return r;
  }

  function fmt(d, opts) {
    return d.toLocaleDateString(undefined, opts || { month: "short", day: "numeric" });
  }

  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  // Days planned in a week, in calendar order.
  function plannedDays(week) {
    return DAYS.filter(function (d) { return week.days[d.key] && RECIPES[week.days[d.key]]; });
  }

  // The week containing today, else the next upcoming one, else the latest.
  function currentWeek() {
    var t = today();
    for (var i = 0; i < WEEKS.length; i++) {
      var s = parseDate(WEEKS[i].start);
      if (t >= s && t < addDays(s, 7)) return WEEKS[i];
    }
    for (var j = 0; j < WEEKS.length; j++) {
      if (parseDate(WEEKS[j].start) > t) return WEEKS[j];
    }
    return WEEKS[WEEKS.length - 1];
  }

  function todayKey(week) {
    var t = today();
    var s = parseDate(week.start);
    var diff = Math.round((t - s) / 86400000);
    return diff >= 0 && diff < 7 ? DAYS[diff].key : null;
  }

  // Small localStorage wrapper; the page works fine if storage is unavailable.
  var store = {
    get: function (k, def) {
      try { var v = localStorage.getItem("tvf-recipes:" + k); return v ? JSON.parse(v) : def; }
      catch (e) { return def; }
    },
    // Returns false if the value couldn't be saved (storage blocked or full).
    set: function (k, v) {
      try { localStorage.setItem("tvf-recipes:" + k, JSON.stringify(v)); return true; } catch (e) { return false; }
    },
    del: function (k) {
      try { localStorage.removeItem("tvf-recipes:" + k); } catch (e) { /* ignore */ }
    }
  };

  // ---------- screen wake lock (keeps the phone awake while cooking) ----------

  var wake = { on: false, lock: null };

  function setWake(on) {
    wake.on = on;
    if (on && "wakeLock" in navigator) {
      navigator.wakeLock.request("screen").then(function (l) {
        wake.lock = l;
      }).catch(function () { wake.on = false; syncWakeButtons(); });
    } else if (wake.lock) {
      wake.lock.release();
      wake.lock = null;
    }
    syncWakeButtons();
  }

  function syncWakeButtons() {
    document.querySelectorAll("[data-act=wake]").forEach(function (b) {
      b.setAttribute("aria-pressed", wake.on ? "true" : "false");
    });
  }

  document.addEventListener("visibilitychange", function () {
    // Wake locks are dropped when the tab is hidden; re-acquire on return.
    if (wake.on && document.visibilityState === "visible") setWake(true);
  });

  // ---------- what's showing ----------
  // Kept while the page is open: the tab, whether steps show as a list or one at a time, the step
  // you're on per recipe, and the week last looked at. "mode" and "snow" are fallbacks when storage is
  // blocked.

  var ui = { tab: "ing", all: true, step: {}, week: null, mode: null, snow: null };

  // ---------- text size, day and evening ----------

  function applyBig() {
    document.documentElement.classList.toggle("bigger", !!store.get("big", false));
  }
  applyBig();

  // Follows the device's light or dark setting until someone picks, then remembers the pick.
  var deviceDark = window.matchMedia("(prefers-color-scheme: dark)");

  function isEvening() {
    var pick = store.get("mode", null) || ui.mode;
    return pick ? pick === "evening" : deviceDark.matches;
  }

  function applyMode() {
    document.documentElement.classList.toggle("evening", isEvening());
    document.querySelector('meta[name="theme-color"]').content = isEvening() ? "#2c4630" : "#627a5e";
  }
  applyMode();
  if (deviceDark.addEventListener) deviceDark.addEventListener("change", function () { applyMode(); rerender(); });

  // Snow falls in December and January. Off for anyone who has asked their device for less motion,
  // unless they turn it on. "snow" is stored only once someone taps the switch.
  function isSnowSeason() {
    var month = today().getMonth();
    return month === 11 || month === 0;
  }

  function isSnowing() {
    if (!window.SNOW || !isSnowSeason()) return false;
    var pick = store.get("snow", ui.snow);
    return pick != null ? pick : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function applySnow() {
    if (window.SNOW) window.SNOW[isSnowing() ? "start" : "stop"]();
  }
  applySnow();

  // ---------- adding the page to a home screen ----------
  // Chrome and Edge say when the page can be installed; the footer then shows a button for it.

  var installPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installPrompt = e;
    renderSettings();
  });
  window.addEventListener("appinstalled", function () {
    installPrompt = null;
    renderSettings();
  });

  // The switches at the bottom of every page.
  function renderSettings() {
    var slot = document.querySelector(".settings");
    if (!slot) return;
    slot.innerHTML =
      '<button class="setting" role="switch" data-act="sky" aria-checked="' + isEvening() + '"><span>Evening colors</span><i class="sky">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/></svg>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></i></button>' +
      (window.SNOW && isSnowSeason() ? '<button class="setting" role="switch" data-act="snow" aria-checked="' + isSnowing() + '"><span>Snow</span><i class="knob"></i></button>' : "") +
      (installPrompt ? '<button class="btn" data-act="install">Add to home screen</button>' : "");
  }

  var DONE_BADGE = '<svg class="did" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M7 12.5l3.5 3.5L17.5 8.5"/></svg>';
  var CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';

  // ---------- cook methods ----------
  // A recipe may list "methods" (e.g. slow cooker / Instant Pot). The chosen method is a
  // per-recipe preference, shared by every card showing that recipe. A saved choice is stored by
  // method "key", so reordering methods in data.js never changes a saved choice. With no saved
  // choice the first method is shown, and its checkmarks use the card's plain scope (other
  // methods' scopes are keyed), so keep the default method first.

  // In-memory copy of each pick, used only when storage has none (e.g. storage is blocked),
  // so the switch still works there without hiding changes made in another tab.
  var methodPicks = Object.create(null);

  function methodStoreKey(slug) {
    return "method:" + slug;
  }

  // The selected method object, or null for a recipe without methods.
  function selectedMethod(slug) {
    var methods = RECIPES[slug].methods || [];
    if (!methods.length) return null;
    var stored = store.get(methodStoreKey(slug), null);
    var key = stored != null ? stored : methodPicks[slug];
    return methods.filter(function (method) { return method.key === key; })[0] || methods[0];
  }

  function selectMethod(slug, key) {
    methodPicks[slug] = key;
    // If saving fails (e.g. storage is full), clear any older saved pick so it can't hide this one.
    if (!store.set(methodStoreKey(slug), key)) store.del(methodStoreKey(slug));
  }

  // Time, ingredients and steps for a method; any field it omits falls back to the recipe's own.
  function resolveRecipe(slug, method) {
    var r = RECIPES[slug];
    var m = method || {};
    return { time: m.time || r.time, ingredients: m.ingredients || r.ingredients, steps: m.steps || r.steps };
  }

  // Checkmark scope: the default (first) method keeps the plain scope; others get their key appended.
  function methodScope(baseScope, slug, method) {
    return method && method !== RECIPES[slug].methods[0] ? baseScope + ":" + method.key : baseScope;
  }

  function methodSwitchHtml(slug, selected) {
    var methods = RECIPES[slug].methods || [];
    if (methods.length < 2) return "";
    function button(method, attrs, body) {
      return "<button " + attrs + ' data-act="method" data-method="' + esc(method.key) + '"' + body + "</button>";
    }
    // Two methods make a switch with a name on each side; more make a row of buttons.
    if (methods.length === 2) {
      var second = selected === methods[1];
      return button(methods[second ? 0 : 1], 'class="flip" role="switch" aria-checked="' + second + '" data-on="' + !second + '"',
        ' aria-label="' + esc(methods[1].label + " instead of " + methods[0].label) + '"><span>' + esc(methods[0].label) + "</span><i></i><span>" + esc(methods[1].label) + "</span>");
    }
    return '<div class="methods" role="group" aria-label="Cook method">' + methods.map(function (method) {
      return button(method, 'class="btn" aria-pressed="' + (method === selected) + '"', ">" + esc(method.label));
    }).join("") + "</div>";
  }

  // Every ingredient across the recipe and its methods, for Recipe Box search.
  function allIngredients(r) {
    return [].concat.apply(r.ingredients, (r.methods || []).map(function (method) { return method.ingredients || []; }));
  }

  // ---------- rendering ----------

  // Collapsed "Nutrition" panel; renders nothing for recipes without nutrition data.
  function nutritionHtml(n) {
    if (!n) return "";
    var stats = [
      ["Calories", n.calories, ""],
      ["Protein", n.protein, " g"],
      ["Carbs", n.carbs, " g"],
      ["Fiber", n.fiber, " g"],
      ["Fat", n.fat, " g"],
      ["Sodium", n.sodium, " mg"]
    ].filter(function (s) { return s[1] != null; });
    var h = '<details class="nutrition"><summary>Nutrition <span class="nut-sum">' +
      (n.calories != null ? "about " + n.calories.toLocaleString() + " cal per serving" : "per serving") + "</span></summary>";
    h += '<dl class="nut-grid">' + stats.map(function (s) {
      return "<div><dt>" + s[0] + "</dt><dd>" + s[1].toLocaleString() + s[2] + "</dd></div>";
    }).join("") + "</dl>";
    var basis = (n.servings ? "Per serving, with the recipe split " + n.servings + " ways. " : "") + (n.basis || "");
    if (basis) h += '<p class="nut-basis">' + esc(basis.trim()) + "</p>";
    return h + "</details>";
  }

  function recipeHtml(slug, opts) {
    var r = RECIPES[slug];
    var method = selectedMethod(slug);
    var view = resolveRecipe(slug, method);
    var scope = methodScope(opts.scope, slug, method);
    var title = opts.link ? '<a href="#/r/' + esc(slug) + '">' + esc(r.title) + "</a>" : esc(r.title);

    var h = '<article class="rec" data-scope="' + esc(scope) + '" data-slug="' + esc(slug) + '"><header>';
    h += '<div class="plate-box">' + ART.plate(Object.assign({ slug: slug, tags: [] }, r)) + "</div>";
    h += '<div class="rec-text">' + (opts.kicker ? '<p class="kicker">' + esc(opts.kicker) + "</p>" : "") +
      '<h2 title="' + esc(r.title) + '">' + title + "</h2>" + (view.time ? '<p class="time">' + esc(view.time) + "</p>" : "") + "</div>";
    // The two everyday buttons come first so they never move; the cook method, when there is one, follows.
    h += '<div class="tools"><button class="btn" data-act="wake" aria-pressed="' + wake.on + '">Keep screen on</button>' +
      '<button class="btn" data-act="big" aria-pressed="' + store.get("big", false) + '" aria-label="Bigger text"><span class="wide">Bigger text</span><span class="narrow" aria-hidden="true">Aa</span></button>' +
      methodSwitchHtml(slug, method) + "</div></header>";
    h += cookHtml(r, view, scope);
    h += '<div class="finish">';
    if (opts.cookedKey) {
      var cooked = store.get(opts.cookedKey, false);
      h += '<button class="go" data-act="cooked" data-key="' + esc(opts.cookedKey) + '" data-day="' + esc(opts.dayName) + '" aria-pressed="' + cooked + '">' + (cooked ? "Cooked. Nice work" : "Mark as cooked") + "</button>";
    }
    return h + '<button class="btn" data-act="reset">Clear checkmarks</button></div></article>';
  }

  // Ingredients, steps and notes: three tabs on a phone; ingredients beside steps or notes on wider screens.
  function cookHtml(r, view, scope) {
    var st = store.get(scope, { ing: [], step: [] });
    var ingredients = view.ingredients, steps = view.steps, n = steps.length;
    var firstOpen = nextStep(st, n);
    var at = Math.min(ui.step[scope] != null ? ui.step[scope] : firstOpen, n);
    var ingCount = st.ing.length + "/" + ingredients.length;

    function tab(key, label, count) {
      return '<button data-act="tab" data-tab-key="' + key + '" aria-pressed="' + (ui.tab === key) + '">' + label + (count ? " <small>" + count + "</small>" : "") + "</button>";
    }
    var h = '<div class="cook" data-tab="' + ui.tab + '"><div class="switch" role="group" aria-label="Show">' +
      tab("ing", "Ingredients", ingCount) + tab("step", "Steps", st.step.length + "/" + n) + tab("note", "Notes") + "</div>";

    h += '<section class="panel p-ing"><h3>Ingredients <small>' + ingCount + "</small></h3>";
    if (r.leftoversOf && RECIPES[r.leftoversOf]) {
      h += '<p><a href="#/r/' + esc(r.leftoversOf) + '">Leftovers from ' + esc(RECIPES[r.leftoversOf].title) + "</a></p>";
    }
    h += '<ul class="checks">' + ingredients.map(function (item, i) { return checkHtml(item, 'data-act="ing" data-i="' + i + '"', st.ing.indexOf(i) >= 0); }).join("") + "</ul></section>";

    h += '<section class="panel p-step"><h3 class="print-only">Steps</h3>';
    if (ui.all) {
      h += '<button class="link" data-act="all">One step at a time</button><ol class="steps">' + steps.map(function (s, i) {
        return '<li><button class="step' + (i === firstOpen ? " now" : "") + '" data-act="step" data-i="' + i + '" aria-pressed="' + (st.step.indexOf(i) >= 0) + '"><i>' + (i + 1) + "</i><span>" + highlight(s) + "</span></button></li>";
      }).join("") + "</ol>";
    } else {
      var end = at >= n;
      h += '<div class="rail">' + steps.map(function (_, i) {
        return '<button data-act="goto" data-i="' + i + '" aria-label="Step ' + (i + 1) + '" class="' + (i < at ? "past" : i === at ? "now" : "") + '">' + (i + 1) + "</button>";
      }).join("") + "</div>";
      h += '<div class="one"><p class="kicker">' + (end ? "All done" : "Step " + (at + 1) + " of " + n) + '</p><p class="big">' + (end ? "Dinner’s ready. Call everyone to the table." : highlight(steps[at])) + "</p></div>";
      h += '<div class="one-nav"><button class="btn" data-act="goto" data-i="' + Math.max(0, at - 1) + '"' + (at ? "" : " disabled") + ">Back</button>" +
        (end ? '<button class="go" data-act="goto" data-i="0">Start over</button>' : '<button class="go" data-act="next" data-i="' + at + '">' + (at === n - 1 ? "Finish" : "Next step") + "</button>") + "</div>";
      if (!end && steps[at + 1]) h += '<p class="upnext"><b>Next</b> ' + esc(steps[at + 1]) + "</p>";
      h += '<button class="link" data-act="all">See all steps</button>';
    }
    h += "</section>";

    h += '<section class="panel p-note"><h3 class="print-only">Notes</h3>' + (r.source ? '<p class="source">' + esc(r.source) + "</p>" : "") + nutritionHtml(r.nutrition) +
      (r.note ? '<aside><b>Your 4&amp;2 note</b> ' + esc(r.note) + "</aside>" : "");
    if (r.tags && r.tags.length) {
      h += '<p class="tags">' + r.tags.map(function (t) { return '<a href="#/box/' + encodeURIComponent(t) + '">' + esc(t) + "</a>"; }).join("") + "</p>";
    }
    return h + "</section></div>";
  }

  // The first step that isn't checked off, or the step count when all are.
  function nextStep(st, n) {
    for (var i = 0; i < n; i++) if (st.step.indexOf(i) < 0) return i;
    return n;
  }

  // Bold the temperatures and times in a step.
  function highlight(s) {
    return esc(s).replace(/(\d+°F|\d+(?:–\d+)? (?:minutes|hours))/g, "<b>$1</b>");
  }

  // One line of a checklist, with a leading amount ("2 cups") in bold.
  var AMOUNT = /^((?:About )?[\d½¼¾⅓⅔]+(?:[–-][\d½¼¾⅓⅔]+)?(?: (?:lb|oz|cups?|tbsp|tsp|cans?|cloves|bags?|packets?|jars?)(?= ))?) (.*)$/;

  function checkHtml(item, attrs, done) {
    var m = item.match(AMOUNT);
    return '<li><button class="check" ' + attrs + ' aria-pressed="' + done + '"><i></i>' +
      (m ? '<span class="amount">' + esc(m[1]) + "</span>" : "") + '<span class="item">' + esc(m ? m[2] : item) + "</span></button></li>";
  }

  // "Week of Dec 21" with the previous and next week that have a plan.
  function weekHeadHtml(week, title, sub, base) {
    var idx = WEEKS.indexOf(week);
    function arrow(w, label, sign) {
      return w ? '<a class="arrow" aria-label="' + label + '" href="' + base + w.start + '">' + sign + "</a>" : '<span class="arrow" aria-hidden="true">' + sign + "</span>";
    }
    return '<div class="week-head"><div><h1>' + esc(title) + "</h1><p>" + esc(sub) + '</p></div><div class="arrows">' +
      arrow(WEEKS[idx - 1], "Previous week", "‹") + arrow(WEEKS[idx + 1], "Next week", "›") + "</div></div>";
  }

  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  function findWeek(start) {
    return WEEKS.filter(function (w) { return w.start === start; })[0] || currentWeek();
  }

  function renderWeek(start, dayKey) {
    if (!WEEKS.length) {
      app.innerHTML = '<p class="page empty">No weeks planned yet.</p>';
      return;
    }
    var week = findWeek(start);
    ui.week = week.start;
    var away = week.away || {};
    var days = plannedDays(week);
    var tk = todayKey(week);
    if (!dayKey) dayKey = tk && (away[tk] || days.some(function (d) { return d.key === tk; })) ? tk : (days[0] && days[0].key);
    var s = parseDate(week.start);
    var nights = Object.keys(away).length;
    var sub = plural(days.length, "dinner") + (nights ? ", " + plural(nights, "night") + (week.awayAt ? " at " + week.awayAt : " away") : "");

    var h = '<div class="wall">' + weekHeadHtml(week, "Week of " + fmt(s), sub, "#/week/") +
      '<div class="props" aria-hidden="true">' + ["boards", "herb", "crock", "herb"].map(ART.pic).join("") + "</div></div>";

    h += '<nav class="doors" aria-label="Days"><div>' + DAYS.map(function (d) {
      var r = week.days[d.key] && RECIPES[week.days[d.key]];
      var what = r ? r.title : away[d.key] && away[d.key].title;
      var isToday = d.key === tk;
      if (!what) return '<span class="door none' + (isToday ? " today" : "") + '"><b>' + d.short + '</b><span class="vh">nothing planned</span></span>';
      var cooked = r && store.get(week.start + ":cooked:" + d.key, false);
      return '<a class="door' + (isToday ? " today" : "") + '" href="#/week/' + week.start + "/" + d.key + '"' + (d.key === dayKey ? ' aria-current="page"' : "") +
        ' title="' + esc(what) + '" aria-label="' + esc(d.long + (isToday ? ", today" : "") + ": " + what + (cooked ? ", cooked" : "")) + '"><b>' + d.short + "</b>" + ART.pic(r ? ART.meal(r) : "house") + (cooked ? DONE_BADGE : "") + "</a>";
    }).join("") + "</div></nav>";

    var optsFor = function (d) {
      return {
        kicker: d.long + ", " + fmt(addDays(s, DAYS.indexOf(d))) + (d.key === tk ? ", tonight" : ""),
        scope: week.start + ":" + d.key,
        cookedKey: week.start + ":cooked:" + d.key,
        dayName: d.long,
        link: true
      };
    };

    h += '<div class="page">';
    if (dayKey === "all") {
      h += '<p class="more"><a href="#/week/' + week.start + '">‹ Back to one day at a time</a></p>';
      days.forEach(function (d) { h += recipeHtml(week.days[d.key], optsFor(d)); });
    } else {
      var d = DAYS.filter(function (x) { return x.key === dayKey; })[0];
      if (d && week.days[d.key] && RECIPES[week.days[d.key]]) {
        h += '<div id="swipe">' + recipeHtml(week.days[d.key], optsFor(d)) + "</div>";
      } else if (d && away[d.key]) {
        h += '<div id="swipe" class="away">' + ART.pic("house") + '<div><p class="kicker">' + esc(d.long + ", " + fmt(addDays(s, DAYS.indexOf(d)))) + "</p><h2>" + esc(away[d.key].title) + "</h2>" +
          (away[d.key].note ? "<p>" + esc(away[d.key].note) + "</p>" : "") + "</div></div>";
      } else {
        h += '<p class="empty">Nothing planned for that day.</p>';
      }
      h += '<p class="more"><span class="hint">Swipe left or right for other days</span><a href="#/week/' + week.start + '/all">See all ' + plural(days.length, "dinner") + " on one page</a></p>";
    }
    app.innerHTML = h + "</div>";
    app.dataset.week = week.start;
    app.dataset.days = DAYS.filter(function (x) { return away[x.key] || days.indexOf(x) >= 0; }).map(function (x) { return x.key; }).join(",");
    app.dataset.day = dayKey;
  }

  // ---------- shopping ----------

  function renderShop(start) {
    if (!WEEKS.length) {
      app.innerHTML = '<p class="page empty">No weeks planned yet.</p>';
      return;
    }
    var week = findWeek(start);
    ui.week = week.start;
    var got = store.get(week.start + ":shop", []); // "Section|item", so editing the list keeps other checks
    var total = 0, have = 0;
    var sections = Object.keys(week.list || {}).map(function (name) {
      return '<section><h2>' + esc(name) + '</h2><ul class="checks">' + week.list[name].map(function (item) {
        var key = name + "|" + item, done = got.indexOf(key) >= 0;
        total++;
        if (done) have++;
        return checkHtml(item, 'data-act="shop" data-item="' + esc(key) + '"', done);
      }).join("") + "</ul></section>";
    }).join("");
    var tips = [].concat(week.tip || []);
    var side = (tips.length ? "<h2>Plan ahead</h2>" + tips.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") : "") +
      (week.onHand ? "<h2>Already on hand</h2><p>" + esc(week.onHand) + "</p>" : "");
    var label = "week of " + fmt(parseDate(week.start));

    var h = '<div class="page">' + weekHeadHtml(week, "Shopping", total ? have + " of " + total + " in the cart, " + label : label.charAt(0).toUpperCase() + label.slice(1), "#/shop/");
    if (week.shopping) h += '<section class="prose">' + (total ? "" : "<h2>Shopping plan</h2>") + "<p>" + esc(week.shopping) + "</p></section>";
    if (!week.shopping && !total && !side) h += '<p class="empty">No shopping plan for this week.</p>';
    h += '<div class="shop' + (total ? "" : " plain") + '">' + sections + (side ? '<section class="tips">' + side + "</section>" : "") + "</div>";
    if (total) h += '<div class="finish"><button class="btn" data-act="shop-reset">Clear checkmarks</button></div>';
    app.innerHTML = h + "</div>";
  }

  // ---------- recipe box ----------

  // Cupboards in the recipe box: name, picture, and the tag that puts a recipe there. A recipe goes
  // in the first one that fits; the last takes the rest.
  var CUPBOARDS = [
    ["Skillet", "skillet", "skillet"],
    ["Slow cooker", "slow", "slow cooker"],
    ["Soup pot", "soup", "soup"],
    ["Oven", "sheet", "oven"],
    ["Everything else", "jar", null]
  ];

  function boxSlugs() {
    return Object.keys(RECIPES).filter(function (k) { return !RECIPES[k].leftoversOf; });
  }

  function renderBox(query, tag) {
    var slugs = boxSlugs();
    var allTags = [];
    slugs.forEach(function (k) {
      (RECIPES[k].tags || []).forEach(function (t) { if (allTags.indexOf(t) < 0) allTags.push(t); });
    });
    allTags.sort();

    var h = '<div class="page box"><div class="box-head"><h1>Recipe box</h1><input class="search" type="search" placeholder="Search ' + slugs.length + ' family recipes" value="' + esc(query || "") + '" aria-label="Search recipes or ingredients"></div>';
    h += '<div class="filters"><button data-tag="" aria-pressed="' + !tag + '">All</button>' + allTags.map(function (t) {
      return '<button data-tag="' + esc(t) + '" aria-pressed="' + (t === tag) + '">' + esc(t) + "</button>";
    }).join("") + '</div><div id="cupboards"></div></div>';
    app.innerHTML = h;
    app.dataset.tag = tag || "";
    fillCupboards(query, tag);
  }

  function fillCupboards(query, tag) {
    var q = (query || "").trim().toLowerCase();
    var browsing = !q && !tag; // searching or filtering always shows its matches
    var hits = boxSlugs().filter(function (k) {
      var r = RECIPES[k];
      if (tag && (r.tags || []).indexOf(tag) < 0) return false;
      if (!q) return true;
      return (r.title + " " + (r.tags || []).join(" ") + " " + allIngredients(r).join(" ")).toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return RECIPES[a].title < RECIPES[b].title ? -1 : 1; });

    var groups = CUPBOARDS.map(function (c) {
      var mine = hits.filter(function (k) { return !c[2] || (RECIPES[k].tags || []).indexOf(c[2]) >= 0; });
      hits = hits.filter(function (k) { return mine.indexOf(k) < 0; });
      return { name: c[0], pic: c[1], slugs: mine };
    }).filter(function (g) { return g.slugs.length; });

    var box = document.getElementById("cupboards");
    if (!groups.length) {
      box.innerHTML = '<p class="empty">Nothing matches that yet. Try another word, or tap All.</p>';
      return;
    }

    var shut = store.get("shut", {});
    var week = WEEKS.length && currentWeek();
    function cupboard(g) {
      var open = !browsing || !shut[g.pic];
      var head = ART.pic(g.pic) + "<span>" + g.name + "</span><small>" + g.slugs.length + "</small>";
      return '<section class="cupboard"><h2>' + (browsing ? '<button data-act="cupboard" data-cup="' + g.pic + '" aria-expanded="' + open + '" aria-controls="cup-' + g.pic + '">' + head + CHEVRON + "</button>" : head) + "</h2>" +
        '<div id="cup-' + g.pic + '"' + (open ? "" : " hidden") + ">" + g.slugs.map(function (k) {
          var r = RECIPES[k];
          var day = week && DAYS.filter(function (d) { return week.days[d.key] === k; })[0];
          return '<a class="tile" href="#/r/' + esc(k) + '"><strong>' + esc(r.title) + "</strong><small>" + esc((r.time || "").split(" · ").slice(0, 2).join(" · ")) + "</small>" + (day ? "<em>" + day.short + " dinner</em>" : "") + "</a>";
        }).join("") + "</div></section>";
    }

    // Two fixed columns on wide screens, split where they balance best, so closing a cupboard never
    // moves another one to the other side.
    function size(list) { return list.reduce(function (n, g) { return n + g.slugs.length + 1; }, 0); }
    function gap(i) { return Math.abs(size(groups.slice(0, i)) - size(groups.slice(i))); }
    var cut = 1;
    for (var i = 2; i < groups.length; i++) if (gap(i) < gap(cut)) cut = i;

    var anyOpen = groups.some(function (g) { return !shut[g.pic]; });
    box.innerHTML = (browsing ? '<button class="link all-cups" data-act="cupboards" data-shut="' + anyOpen + '">' + (anyOpen ? "Close all" : "Open all") + "</button>" : "") +
      '<div class="cupboards"><div>' + groups.slice(0, cut).map(cupboard).join("") + "</div><div>" + groups.slice(cut).map(cupboard).join("") + "</div></div>";
  }

  function renderRecipe(slug) {
    if (!Object.prototype.hasOwnProperty.call(RECIPES, slug)) {
      app.innerHTML = '<p class="page empty">Recipe not found. <a href="#/box">Back to the recipe box</a></p>';
      return;
    }
    app.innerHTML = '<div class="page"><a class="back" href="#/box">‹ Recipe box</a>' + recipeHtml(slug, { scope: "r:" + slug }) + "</div>";
    document.title = RECIPES[slug].title + " · Vernon Family Recipes";
  }

  // ---------- routing ----------
  // #/week, #/week/<monday>/<day or "all">, #/shop/<monday>, #/box, #/box/<tag>, #/r/<slug>

  var NAV = [
    ["week", "This week", "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"],
    ["box", "Recipe box", "M3 11h18v9H3zM6 11V7h12v4M8 7V4h8v3M10 15h4"],
    ["shop", "Shopping", "M3 10h18l-2 10H5zM8 10l3-6M16 10l-3-6"]
  ];

  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var tab = parts[0] === "box" || parts[0] === "r" ? "box" : parts[0] === "shop" ? "shop" : "week";
    document.title = "Vernon Family Recipes";
    if (parts[0] === "box") renderBox("", decodeURIComponent(parts[1] || ""));
    else if (parts[0] === "r") renderRecipe(parts[1]);
    else if (parts[0] === "shop") renderShop(parts[1]);
    else renderWeek(parts[1], parts[2]);

    document.body.className = "v-" + tab;
    document.querySelectorAll(".nav").forEach(function (nav) {
      nav.innerHTML = NAV.map(function (n) {
        // Shopping opens the week you were just looking at.
        return '<a href="#/' + n[0] + (n[0] === "shop" && ui.week ? "/" + ui.week : "") + '"' + (n[0] === tab ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + n[2] + '"/></svg><span>' + n[1] + "</span></a>";
      }).join("");
    });
    renderSettings();
  }

  // Re-render in place (used after checking things off), keeping the scroll position and the focus.
  function rerender() {
    var y = window.scrollY;
    var key = focusKey(document.activeElement);
    route();
    window.scrollTo(0, y);
    if (key) {
      Array.prototype.some.call(document.querySelectorAll("button"), function (b) {
        if (focusKey(b) !== key || !b.offsetParent) return false;
        b.focus({ preventScroll: true });
        return true;
      });
    }
  }

  function focusKey(el) {
    if (!el || !el.dataset || !el.dataset.act) return "";
    var d = el.dataset, rec = el.closest(".rec");
    return [d.act, d.i, d.tabKey, d.item, d.cup, rec && rec.dataset.slug].join("|");
  }

  window.addEventListener("hashchange", function () { ui.tab = "ing"; route(); window.scrollTo(0, 0); });

  // ---------- interactions ----------

  var toast = document.getElementById("toast"), toastTimer;

  function say(text) {
    toast.textContent = text;
    toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("on"); }, 2600);
  }

  // Slide a switch's knob to its new side after a re-render.
  function slide(selector, on, far) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(selector).forEach(function (el) {
      if (el.animate) el.animate([{ "--at": on ? "0px" : far }, { "--at": on ? far : "0px" }], { duration: 160, easing: "ease-out" });
    });
  }

  // In one-step view, bring the whole step and its buttons into view if the bottom bar hides them.
  function settle(scope) {
    var rec = Array.prototype.filter.call(document.querySelectorAll(".rec"), function (el) { return el.dataset.scope === scope; })[0];
    var bar = rec && rec.querySelector(".one-nav");
    if (!bar || !bar.offsetParent) return;
    var nav = document.querySelector(".nav-bottom");
    var end = nav.offsetParent ? nav.getBoundingClientRect().top : window.innerHeight;
    if (bar.getBoundingClientRect().bottom > end) rec.querySelector(".cook").scrollIntoView({ block: "start" });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var act = b.dataset.act;
    var rec = b.closest(".rec");
    var scope = rec && rec.dataset.scope;
    var i = +b.dataset.i;

    if (act === "ing" || act === "step") {
      var st = store.get(scope, { ing: [], step: [] });
      var at = st[act].indexOf(i);
      if (at >= 0) st[act].splice(at, 1); else st[act].push(i);
      store.set(scope, st);
      rerender();
    } else if (act === "tab") {
      ui.tab = b.dataset.tabKey;
      rerender();
      settle(scope);
    } else if (act === "all") {
      ui.all = !ui.all;
      delete ui.step[scope];
      rerender();
      settle(scope);
    } else if (act === "goto") {
      ui.step[scope] = i;
      rerender();
      settle(scope);
    } else if (act === "next") {
      var progress = store.get(scope, { ing: [], step: [] });
      if (progress.step.indexOf(i) < 0) progress.step.push(i);
      store.set(scope, progress);
      ui.step[scope] = i + 1;
      rerender();
      settle(scope);
    } else if (act === "reset") {
      // Clears the recipe as shown, i.e. only the selected cook method's checkmarks.
      store.del(scope);
      delete ui.step[scope];
      rerender();
      say("Checkmarks cleared.");
    } else if (act === "method") {
      selectMethod(rec.dataset.slug, b.dataset.method);
      rerender();
      slide(".flip i", b.dataset.on === "true", "22px");
    } else if (act === "cooked") {
      var cooked = !store.get(b.dataset.key, false);
      store.set(b.dataset.key, cooked);
      rerender();
      say(b.dataset.day + (cooked ? " is checked off in your week." : " is no longer checked off."));
    } else if (act === "wake") {
      if (!("wakeLock" in navigator)) {
        say("This browser can’t keep the screen on. Try Safari 16.4 or newer, or Chrome.");
        return;
      }
      setWake(!wake.on);
    } else if (act === "big") {
      store.set("big", !store.get("big", false));
      applyBig();
      rerender();
    } else if (act === "sky") {
      ui.mode = isEvening() ? "day" : "evening";
      store.set("mode", ui.mode);
      applyMode();
      rerender();
      slide(".sky", isEvening(), "26px");
    } else if (act === "snow") {
      ui.snow = !isSnowing();
      store.set("snow", ui.snow);
      applySnow();
      rerender();
      slide(".knob", isSnowing(), "22px");
    } else if (act === "install") {
      if (installPrompt) installPrompt.prompt();
      installPrompt = null; // a prompt can only be used once
      renderSettings();
    } else if (act === "shop") {
      var got = store.get(ui.week + ":shop", []);
      var had = got.indexOf(b.dataset.item);
      if (had >= 0) got.splice(had, 1); else got.push(b.dataset.item);
      store.set(ui.week + ":shop", got);
      rerender();
    } else if (act === "shop-reset") {
      store.del(ui.week + ":shop");
      rerender();
      say("Checkmarks cleared.");
    } else if (act === "cupboard" || act === "cupboards") {
      var shut = store.get("shut", {});
      if (act === "cupboards") {
        shut = {};
        if (b.dataset.shut === "true") CUPBOARDS.forEach(function (c) { shut[c[1]] = true; });
      } else if (shut[b.dataset.cup]) delete shut[b.dataset.cup];
      else shut[b.dataset.cup] = true;
      store.set("shut", shut);
      rerender();
    } else if (b.hasAttribute("data-tag")) {
      var tag = b.dataset.tag;
      var left = app.querySelector(".filters").scrollLeft;
      history.replaceState(null, "", tag ? "#/box/" + encodeURIComponent(tag) : "#/box");
      renderBox(app.querySelector(".search").value, tag);
      app.querySelector(".filters").scrollLeft = left;
      app.querySelector('.filters [aria-pressed="true"]').focus({ preventScroll: true });
    }
  });

  app.addEventListener("input", function (e) {
    if (e.target.classList.contains("search")) fillCupboards(e.target.value, app.dataset.tag);
  });

  // Swipe between days on the week view.
  var touch = null;
  app.addEventListener("touchstart", function (e) {
    if (!e.target.closest("#swipe")) { touch = null; return; }
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  app.addEventListener("touchend", function (e) {
    if (!touch) return;
    var dx = e.changedTouches[0].clientX - touch.x;
    var dy = e.changedTouches[0].clientY - touch.y;
    touch = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    var days = app.dataset.days.split(",");
    var i = days.indexOf(app.dataset.day) + (dx < 0 ? 1 : -1);
    if (i >= 0 && i < days.length) location.hash = "#/week/" + app.dataset.week + "/" + days[i];
  }, { passive: true });

  // ---------- update check ----------
  // GitHub Pages lets browsers reuse files for up to 10 minutes (a home-screen app can hold them
  // longer), so a refresh may still show an old version. Take a snapshot of the files this page
  // loaded, then compare it with the server's current copies on load, when the tab comes back, and
  // every 5 minutes. Those fetches also refresh the browser's cache, so tapping the banner loads the
  // latest. Best effort: if the browser has already dropped its cached copies, or the first snapshot
  // only succeeds later (e.g. opened offline) after another tab refreshed the cache, the snapshot
  // already holds the new files and this visit misses the banner.

  var UPDATE_CHECK_INTERVAL_MS = 5 * 60 * 1000;
  var UPDATE_CHECK_TIMEOUT_MS = 20 * 1000;
  var watchedFiles = []; // filled in by startUpdateCheck once the page has loaded
  var loadedSnapshot = null;
  var snapshotPending = null;
  var checking = false;
  var bannerShown = false;

  // Settles like `promise`, or rejects if it takes longer than `ms`.
  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error("update check timed out")); }, ms);
      promise.then(function (value) {
        clearTimeout(timer);
        resolve(value);
      }, function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  function fetchSnapshot(cacheMode) {
    // Cancel a stalled connection so the one-at-a-time guards below always release.
    var controller = window.AbortController ? new window.AbortController() : null;
    var textsPromise = Promise.all(watchedFiles.map(function (file) {
      return fetch(file, { cache: cacheMode, signal: controller && controller.signal }).then(function (res) {
        if (!res.ok) throw new Error(file + " " + res.status);
        return res.text();
      });
    }));
    return withTimeout(textsPromise, UPDATE_CHECK_TIMEOUT_MS).then(function (fileTexts) {
      return fileTexts.join("\n");
    }, function (err) {
      if (controller) controller.abort(); // timed out or one file failed: stop the rest
      throw err;
    });
  }

  function ensureLoadedSnapshot() {
    // "force-cache" reads the copies the browser cached when it loaded this page. One read at a time,
    // and a failed read (e.g. opened offline) is retried by the next check.
    if (loadedSnapshot !== null) return Promise.resolve();
    if (!snapshotPending) {
      snapshotPending = fetchSnapshot("force-cache").then(function (snapshot) {
        loadedSnapshot = snapshot;
      }, function (err) {
        snapshotPending = null;
        throw err;
      });
    }
    return snapshotPending;
  }

  function showUpdateBanner() {
    bannerShown = true;
    var banner = document.createElement("button");
    banner.className = "update-banner";
    banner.textContent = "New version — tap to refresh";
    banner.addEventListener("click", function () { location.reload(); });
    document.body.appendChild(banner);
  }

  function compareWithServer() {
    return fetchSnapshot("no-cache").then(function (latestSnapshot) {
      if (latestSnapshot !== loadedSnapshot) showUpdateBanner();
    });
  }

  function checkForUpdate() {
    if (bannerShown || checking || document.hidden) return;
    checking = true; // one check at a time, so a slow check can't overlap the next one
    function done() { checking = false; } // offline or server hiccup: the next check tries again
    ensureLoadedSnapshot().then(compareWithServer).then(done, done);
  }

  // The page's own stylesheets and scripts (style.css, data.js, app.js), read from its tags so a file
  // added to index.html is watched too. Anything from another origin (another site, a browser
  // extension) is skipped.
  function pageFiles() {
    return Array.prototype.map.call(
      document.querySelectorAll('link[rel="stylesheet"][href], script[src]'),
      function (el) { return el.getAttribute("href") || el.getAttribute("src"); }
    ).filter(function (url) {
      try { return new URL(url, location.href).origin === location.origin; } catch (e) { return false; }
    });
  }

  function startUpdateCheck() {
    watchedFiles = pageFiles();
    if (!watchedFiles.length) return;
    // Snapshot right away, even in a background tab, before another tab's check can refresh the cache.
    ensureLoadedSnapshot().catch(function () { /* retried by the next check */ });
    checkForUpdate();
    document.addEventListener("visibilitychange", checkForUpdate);
    setInterval(checkForUpdate, UPDATE_CHECK_INTERVAL_MS);
  }

  if (window.fetch && window.Promise && window.URL) {
    // Wait for the whole page so tags below this script are listed too.
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startUpdateCheck);
    else startUpdateCheck();
  }

  route();
})();
