{
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bySlug = s => BOX.find(r => r.slug === s);

/* ---------- drawings: colours come from each design's CSS variables ---------- */
const svg = (inner, cls = "") => `<svg class="v ${cls}" viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;
const steam = `<path class="steam" d="M46 26c-5-6 5-9 0-16M62 24c-5-6 5-9 0-16M78 26c-5-6 5-9 0-16"/>`;
const V = {
  skillet: `<path class="b2" d="M79 73l31 27c5 5-2 13-8 8L72 81z"/><circle class="b1" cx="52" cy="53" r="42"/><circle class="b2" cx="52" cy="53" r="35"/><g class="f1"><ellipse cx="40" cy="42" rx="12" ry="9"/><ellipse cx="66" cy="60" rx="13" ry="9"/><ellipse cx="42" cy="68" rx="10" ry="8"/></g><g class="f2"><circle cx="60" cy="37" r="5"/><circle cx="54" cy="55" r="5"/><circle cx="29" cy="57" r="4"/></g><g class="f3"><circle cx="71" cy="44" r="4"/><circle cx="56" cy="74" r="4"/><circle cx="48" cy="29" r="3.5"/></g>`,
  soup: `${steam}<path class="b2" d="M8 56h16v13H12c-4 0-4-13-4-13zM96 56h16s0 13-4 13H96z"/><path class="b1" d="M20 48h80v40c0 11-8 18-18 18H38c-10 0-18-7-18-18z"/><path class="b2" d="M20 88c0 11 8 18 18 18h44c10 0 18-7 18-18-4 5-10 6-18 6H38c-8 0-14-1-18-6z"/><rect class="b3" x="16" y="42" width="88" height="10" rx="5"/><path class="hi" d="M31 60v24"/>`,
  slow: `<path class="gl" d="M22 44c4-20 72-20 76 0z"/><circle class="b2" cx="60" cy="25" r="6"/><path class="b2" d="M4 58h14v12H8c-4 0-4-12-4-12zM102 58h14s0 12-4 12h-10z"/><path class="b1" d="M14 50h92l-5 42c-1 7-6 12-13 12H32c-7 0-12-5-13-12z"/><rect class="b3" x="10" y="42" width="100" height="10" rx="5"/><circle class="b3" cx="60" cy="82" r="11"/><path class="kn" d="M60 82v-8"/><path class="hi" d="M28 60l2 24"/>`,
  sheet: `<rect class="b2" x="6" y="24" width="108" height="76" rx="10"/><rect class="b1" x="6" y="20" width="108" height="76" rx="10"/><rect class="b2" x="14" y="28" width="92" height="60" rx="5"/><g class="f1"><rect x="20" y="35" width="34" height="13" rx="6.500" transform="rotate(-8 37 41)"/><rect x="24" y="54" width="34" height="13" rx="6.500" transform="rotate(6 41 60)"/><rect x="20" y="70" width="32" height="12" rx="6" transform="rotate(-4 36 76)"/></g><g class="f2"><rect x="66" y="34" width="11" height="11" rx="3"/><rect x="82" y="37" width="11" height="11" rx="3" transform="rotate(20 87 42)"/><rect x="70" y="50" width="11" height="11" rx="3" transform="rotate(-14 75 55)"/></g><path class="f3s" d="M66 72l28-6M68 80l26-5M88 58l10 2"/>`,
  fryer: `<rect class="b1" x="24" y="10" width="72" height="96" rx="22"/><path class="b2" d="M24 84c0 14 8 22 22 22h28c14 0 22-8 22-22z"/><circle class="b3" cx="60" cy="32" r="12"/><path class="kn" d="M60 32l6-6"/><rect class="b3" x="32" y="52" width="56" height="34" rx="8"/><rect class="b2" x="50" y="62" width="20" height="30" rx="7"/><path class="hi" d="M34 34v10"/>`,
  pasta: `<g class="noo"><path d="M24 58c4-30 34-34 40-14M40 58c0-28 40-36 46-6M56 58c2-24 40-24 42 0M30 50c14-22 50-22 62 0"/></g><g class="f3"><circle cx="44" cy="40" r="7"/><circle cx="74" cy="36" r="7"/></g><g class="f1"><ellipse cx="60" cy="47" rx="10" ry="6"/></g><path class="b1" d="M8 56h104c0 26-18 44-38 46H46C26 100 8 82 8 56z"/><path class="b2" d="M18 80c8 14 18 21 28 22h28c10-1 20-8 28-22-24 12-60 12-84 0z"/><rect class="b3" x="6" y="51" width="108" height="9" rx="4.500"/>`,
  pizza: `<circle class="crust" cx="60" cy="60" r="50"/><circle class="cheese" cx="60" cy="60" r="41"/><g class="f2"><circle cx="44" cy="42" r="8"/><circle cx="78" cy="48" r="8"/><circle cx="58" cy="78" r="8"/><circle cx="32" cy="66" r="6"/><circle cx="84" cy="74" r="6"/></g><g class="f3"><circle cx="60" cy="34" r="4"/><circle cx="60" cy="58" r="4"/><circle cx="44" cy="88" r="4"/></g><path class="cut" d="M60 10v100M17 35l86 50M17 85l86-50"/>`,
  jar: `<rect class="b2" x="34" y="12" width="52" height="14" rx="4"/><path class="gl" d="M30 34c0-5 4-8 8-8h44c4 0 8 3 8 8v62c0 8-5 12-12 12H42c-7 0-12-4-12-12z"/><path class="f2" d="M36 48h48v46c0 5-3 8-8 8H44c-5 0-8-3-8-8z"/><rect class="b3" x="42" y="58" width="36" height="26" rx="3"/><path class="kn" d="M49 67h22M49 75h15"/>`,
  herb: `<g class="lf"><ellipse cx="60" cy="14" rx="9" ry="13" transform="rotate(0 60 14)"/><ellipse cx="48" cy="20" rx="9" ry="13" transform="rotate(-35 48 20)" style="fill:#8fac5c"/><ellipse cx="73" cy="20" rx="9" ry="13" transform="rotate(35 73 20)" style="fill:#577336"/><ellipse cx="36" cy="31" rx="9" ry="13" transform="rotate(-50 36 31)"/><ellipse cx="84" cy="31" rx="9" ry="13" transform="rotate(50 84 31)" style="fill:#8fac5c"/><ellipse cx="60" cy="30" rx="9" ry="13" transform="rotate(0 60 30)" style="fill:#577336"/><ellipse cx="47" cy="40" rx="9" ry="13" transform="rotate(-30 47 40)"/><ellipse cx="74" cy="40" rx="9" ry="13" transform="rotate(30 74 40)" style="fill:#8fac5c"/><ellipse cx="27" cy="46" rx="9" ry="13" transform="rotate(-70 27 46)" style="fill:#577336"/><ellipse cx="93" cy="46" rx="9" ry="13" transform="rotate(70 93 46)"/><ellipse cx="38" cy="54" rx="9" ry="13" transform="rotate(-55 38 54)" style="fill:#8fac5c"/><ellipse cx="83" cy="54" rx="9" ry="13" transform="rotate(55 83 54)" style="fill:#577336"/><ellipse cx="60" cy="50" rx="9" ry="13" transform="rotate(0 60 50)"/><ellipse cx="50" cy="62" rx="9" ry="13" transform="rotate(-35 50 62)" style="fill:#8fac5c"/><ellipse cx="71" cy="62" rx="9" ry="13" transform="rotate(35 71 62)" style="fill:#577336"/></g><path class="tc2" d="M30 68h60v12H30z"/><path class="tc1" d="M35 80h50l-7 36H42z"/><path class="tc2" d="M72 80h13l-7 36h-9z"/>`,
  bowl: `${steam}<ellipse style="fill:#d9843a" cx="60" cy="52" rx="46" ry="13"/><g class="f3"><circle cx="42" cy="51" r="4"/><circle cx="78" cy="53" r="4"/><circle cx="61" cy="47" r="3.500"/></g><g style="fill:#fbf3df"><ellipse cx="54" cy="56" rx="8" ry="4"/><ellipse cx="70" cy="49" rx="6" ry="3"/></g><path class="b1" d="M10 52c0 11 22 16 50 16s50-5 50-16c2 26-14 46-34 52H44C24 98 8 78 10 52z"/><path class="b2" d="M22 84c6 10 14 17 22 20h32c8-3 16-10 22-20-20 10-56 10-76 0z"/><rect class="b2" x="40" y="102" width="40" height="8" rx="3"/>`,
  chicken: `<g transform="rotate(42 60 60)"><rect class="bone" x="53" y="78" width="14" height="32" rx="5"/><circle class="bone" cx="52" cy="112" r="9"/><circle class="bone" cx="68" cy="112" r="9"/><path style="fill:#b06f2c" d="M60 4c24 0 36 20 34 42-2 20-14 40-34 40S28 66 26 46C24 24 36 4 60 4z"/><path style="fill:#dc9a45" d="M58 4c20 0 30 18 28 38-2 19-12 36-28 38-18-2-30-18-32-36C24 24 36 4 58 4z"/><path style="fill:none;stroke:#f6cf8c;stroke-width:7;stroke-linecap:round" d="M42 26c-4 6-5 13-4 20"/></g>`,
  taco: `<path style="fill:#b87a2c" d="M18 88C16 46 44 20 74 24c24 4 38 28 36 64z"/><g class="f3"><circle cx="30" cy="54" r="11"/><circle cx="44" cy="38" r="12"/><circle cx="62" cy="29" r="12"/><circle cx="82" cy="33" r="12"/><circle cx="98" cy="47" r="11"/></g><g class="f2"><circle cx="38" cy="50" r="7"/><circle cx="56" cy="37" r="7"/><circle cx="76" cy="37" r="7"/></g><path style="fill:#eec063" d="M8 96C6 60 30 38 56 38s50 22 48 58c0 4-3 6-7 6H15c-4 0-7-2-7-6z"/><path style="fill:none;stroke:#d39a3c;stroke-width:4;stroke-linecap:round" d="M30 74l5 3M50 60l6 1M74 66l4 5M44 86l6 1M70 88l6-2"/>`,
  boards: `<path class="wd2" d="M66 8c9 0 12 6 11 14l-2 12c18 4 27 14 27 30v50H40V64c0-16 9-26 23-30l-2-12c-1-8 0-14 5-14z"/><circle style="fill:var(--bg)" cx="68" cy="18" r="4"/><path class="wd1" d="M36 40c6 0 8 4 7 10l-1 8c14 3 22 12 22 26v30H12V84c0-14 6-23 18-26l-1-8c-1-6 1-10 7-10z"/><circle style="fill:var(--wd2)" cx="36" cy="49" r="3.500"/><path style="fill:none;stroke:var(--wd2);stroke-width:2;opacity:.5" d="M24 72v36M36 68v40M50 74v34"/>`,
  crock: `<path style="fill:none;stroke:var(--wd2);stroke-width:6;stroke-linecap:round" d="M48 54L38 14M62 54V8M74 54l12-38"/><ellipse class="wd1" cx="37" cy="14" rx="8" ry="12" transform="rotate(-14 37 14)"/><ellipse class="wd1" cx="87" cy="16" rx="8" ry="12" transform="rotate(16 87 16)"/><path style="fill:#f4f0e6;stroke:#cfc7b6;stroke-width:2" d="M28 52h64l-5 54c0 5-4 8-9 8H42c-5 0-9-3-9-8z"/><path style="fill:#ddd5c4" d="M80 52h12l-5 54c0 5-4 8-9 8h-6z"/>`,
  house: `<path class="b2" d="M78 22h12v24H78z"/><path class="f2" d="M60 12L8 56h104z"/><path style="fill:#f3cf8e" d="M22 54h76v52H22z"/><path class="b1" d="M50 72h20v34H50zM30 66h13v14H30zM77 66h13v14H77z"/><circle class="b3" cx="65" cy="90" r="2"/>`
};
const vessel = r => { const t = r.tags; return t.includes("slow cooker") ? "slow" : t.includes("air fryer") ? "fryer" : t.includes("soup") ? "soup" : t.includes("pizza") ? "pizza" : t.includes("pasta") ? "pasta" : t.includes("skillet") ? "skillet" : t.includes("side dish") && !t.includes("oven") || t.includes("leftovers") ? "jar" : "sheet"; };
const meal = r => /Taco/.test(r.title) ? "taco" : r.tags.includes("soup") ? "bowl" : r.tags.includes("air fryer") ? "chicken" : vessel(r);
const pic = (k, c) => svg(V[k], c);
const plate = r => r && r.slug === "air-fryer-chicken-tenders"
  ? `<svg class="v plate" viewBox="0 0 320 320" aria-hidden="true"><ellipse class="shade" cx="166" cy="172" rx="146" ry="142"/><circle class="p1" cx="160" cy="160" r="146"/><circle class="p2" cx="160" cy="160" r="137"/><circle class="p3" cx="160" cy="160" r="104"/>
  <g class="beans"><path d="M92 196c30 12 60 30 78 52M84 208c26 8 54 26 70 46M100 186c34 10 66 28 88 54M112 178c30 8 64 26 84 50"/></g>
  <g class="sweet">${[[196,96,10],[222,112,-14],[204,128,24],[232,140,6],[214,158,-20],[240,170,16],[190,146,-6],[222,186,10]].map(([x,y,a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect class="s2" x="-13" y="-9" width="26" height="25" rx="5"/><rect class="s1" x="-13" y="-13" width="26" height="24" rx="5"/></g>`).join("")}</g>
  <g class="tenders">${[[104,96,-28],[134,116,-22],[106,140,-34],[142,160,-18]].map(([x,y,a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="t2" d="M-48 5c0-14 14-20 30-18 22 3 44-6 62 3 12 6 10 24-3 28-20 6-42-1-62 3-15 2-27-4-27-16z"/><path class="t1" d="M-48 0c0-14 14-20 30-18 22 3 44-6 62 3 12 6 10 20-3 24-20 6-42-1-62 3-15 2-27-2-27-12z"/><path class="t3" d="M-34-6l8 3M-14-8l7 5M8-9l8 4M30-10l7 4M-24 4l8 1M0 2l8 3M22 1l9 2"/></g>`).join("")}</g>
  <circle class="ram2" cx="212" cy="222" r="29"/><circle class="ram1" cx="212" cy="219" r="29"/><circle class="ranch" cx="212" cy="219" r="22"/><g class="herb"><circle cx="205" cy="214" r="2.500"/><circle cx="217" cy="222" r="2.500"/><circle cx="212" cy="211" r="2"/><circle cx="206" cy="227" r="2"/></g></svg>`
  : `<svg class="v plate" viewBox="0 0 320 320" aria-hidden="true"><ellipse class="shade" cx="166" cy="172" rx="146" ry="142"/><circle class="p1" cx="160" cy="160" r="146"/><circle class="p2" cx="160" cy="160" r="137"/><circle class="p3" cx="160" cy="160" r="104"/><svg x="78" y="76" width="164" height="164" viewBox="0 0 120 120">${V[r ? meal(r) : "house"]}</svg></svg>`;
const ico = {
  week: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg>`,
  box: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v9H3zM6 11V7h12v4M8 7V4h8v3M10 15h4"/></svg>`,
  shop: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18l-2 10H5zM8 10l3-6M16 10l-3-6"/></svg>`
};

/* ---------- state ---------- */
const S = { d: "home", v: "week", day: "wed", slug: "air-fryer-chicken-tenders", night: {}, phone: false, big: false, awake: false, step: {}, tab: "ing", m: 0, done: { "i:air-fryer-chicken-tenders:0": 1, "i:air-fryer-chicken-tenders:8": 1, "i:air-fryer-chicken-tenders:9": 1, "s:air-fryer-chicken-tenders:0": 1 }, q: "", tag: "All", all: true, shut: {} };
const KEYS = ["night", "big", "done", "step", "shut"];
try { const o = JSON.parse(localStorage.getItem("farmhouse-looks") || "{}"); for (const k of KEYS) if (o[k] !== undefined) S[k] = o[k]; } catch (e) {}
const save = () => { try { localStorage.setItem("farmhouse-looks", JSON.stringify(Object.fromEntries(KEYS.map(k => [k, S[k]])))); } catch (e) {} };

/* ---------- shared parts ---------- */
const day = id => WEEK.find(d => d.id === id);
const time = r => (r.methods && r.methods[S.m] && r.methods[S.m].time) || r.time;
const steps = r => (r.methods && r.methods[S.m] && r.methods[S.m].steps) || r.steps;
const hot = s => esc(s).replace(/(\d+°F|\d+(?:–\d+)? (?:minutes|hours))/g, "<b>$1</b>");
const count = (p, r, n) => Array.from({ length: n }, (_, i) => S.done[`${p}:${r.slug}:${i}`] ? 1 : 0).reduce((a, b) => a + b, 0);
const nextStep = r => { const l = steps(r); const i = l.findIndex((_, i) => !S.done[`s:${r.slug}:${i}`]); return i < 0 ? l.length : i; };
const UNIT = /^([\d½¼¾⅓]+(?:[–-]\d+)?(?: (?:lb|oz|cups?|tbsp|tsp|cans?|cloves))?) (.*)$/;
const amt = s => { const m = s.match(UNIT); return m ? [m[1], m[2]] : ["", s]; };
const check = (key, body, extra = "") => `<li><button class="ck ${extra}" data-a="tick" data-x="${esc(key)}" aria-pressed="${!!S.done[key]}"><i></i>${body}</button></li>`;
const ings = r => `<ul class="ings">${r.ingredients.map((s, i) => { const [a, b] = amt(s); return check(`i:${r.slug}:${i}`, `<span class="am">${esc(a)}</span><span class="nm">${esc(b)}</span>`); }).join("")}</ul>`;
const dirs = r => { const nx = nextStep(r); return `<ol class="dirs">${steps(r).map((s, i) => `<li><button class="st ${i === nx ? "now" : ""}" data-a="tick" data-x="s:${r.slug}:${i}" aria-pressed="${!!S.done[`s:${r.slug}:${i}`]}"><i>${i + 1}</i><span>${hot(s)}</span></button></li>`).join("")}</ol>`; };
const hd = (t, r, p, n) => `<h3>${t}<small>${count(p, r, n)}/${n}</small></h3>`;
const seg = r => `<div class="seg" role="group" aria-label="Cook method">${r.methods.map((m, i) => `<button data-a="method" data-x="${i}" aria-pressed="${S.m === i}">${m.label}</button>`).join("")}</div>`;
// Painted Pantry's cook method: one switch with a name on each side.
const flip = r => `<button class="flip" role="switch" data-a="method" data-x="${S.m ? 0 : 1}" aria-checked="${!!S.m}" aria-label="Cook in the ${r.methods[1].label.toLowerCase()} instead of the ${r.methods[0].label.toLowerCase()}"><span>${r.methods[0].label}</span><i></i><span>${r.methods[1].label}</span></button>`;
// The two everyday buttons come first so they never shift; the cook method, when a recipe has one, follows.
const tools = (r, pick = seg) => `<div class="tools"><button class="tb" data-a="awake" aria-pressed="${S.awake}">Keep screen on</button><button class="tb" data-a="big" aria-pressed="${S.big}" aria-label="Bigger text"><span class="full-t">Bigger text</span><span class="aa" aria-hidden="true">Aa</span></button>${r.methods ? pick(r) : ""}</div>`;
const extras = r => `<div class="ext"><details class="nut"><summary>Nutrition <span>about ${r.n[0]} cal per serving</span></summary><dl>${["Calories","Protein","Carbs","Fiber","Fat","Sodium"].map((k, i) => `<div><dt>${k}</dt><dd>${r.n[i].toLocaleString("en-US")}${["", " g", " g", " g", " g", " mg"][i]}</dd></div>`).join("")}</dl><p>Per serving, with the recipe split 8 ways. ${esc(r.basis)}</p></details><aside><b>Your 4&amp;2 note</b> ${esc(r.note)}</aside><div class="fin"><button class="go" data-a="tick" data-x="cooked:${r.slug}" aria-pressed="${!!S.done["cooked:" + r.slug]}">${S.done["cooked:" + r.slug] ? "Cooked. Nice work" : "Mark as cooked"}</button><button class="tb" data-a="clear" data-x="${r.slug}">Clear checkmarks</button></div></div>`;
const tags = r => `<p class="tags">${r.tags.map(t => `<span>${t}</span>`).join("")}</p>`;
const NAV = [["week", "This week"], ["box", "Recipe box"], ["shop", "Shopping"]];
const nav = (cls) => `<nav class="${cls}" aria-label="Vernon Kitchen">${NAV.map(([v, t]) => `<button data-a="view" data-x="${v}" ${S.v === v || (v === "box" && S.v === "recipe") ? 'aria-current="page"' : ""}>${ico[v]}<span>${t}</span></button>`).join("")}</nav>`;
const weekHd = `<div class="whd"><div><h1>Week of Dec 21</h1><p>5 dinners, 2 nights at DD and Papa’s</p></div><div class="arr"><button data-a="soon" aria-label="Previous week">‹</button><button data-a="soon" aria-label="Next week">›</button></div></div>`;
const when = d => `${d.name}, Dec ${d.date}${d.id === "wed" ? ", tonight" : ""}`;
const away = d => `<div class="away">${pic("house")}<div><h2>${esc(d.away)}</h2><p>${esc(d.todo)}</p></div></div>`;
const CUPS = [["Skillet", "skillet", "skillet"], ["Slow cooker", "slow", "slow cooker"], ["Soup pot", "soup", "soup"], ["Oven", "sheet", "oven"], ["Everything else", "jar", null]]; // name, picture, tag
const TAGS = ["All", "chicken", "turkey", "beef", "soup", "skillet", "slow cooker", "oven", "pasta", "side dish", "make ahead", "air fryer", "pork", "sausage", "pizza", "casserole", "instant pot", "leftovers", "makes leftovers", "thanksgiving"];
const inWeek = s => { const d = WEEK.find(d => d.slug === s); return d ? `<em>${d.short} dinner</em>` : ""; };
const found = () => { const q = S.q.trim().toLowerCase(); return BOX.filter(r => (S.tag === "All" || r.tags.includes(S.tag)) && (!q || (r.title + " " + r.tags.join(" ") + " " + (r.ingredients || []).join(" ")).toLowerCase().includes(q))); };
const boxHd = `<div class="bhd"><h1>Recipe box</h1><label><span class="vh">Search recipes</span><input data-q id="q" type="search" placeholder="Search 33 family recipes" value=""></label></div>`;
const chips = () => `<div class="chips">${TAGS.map(t => `<button data-a="tag" data-x="${t}" aria-pressed="${S.tag === t}">${t === "All" ? "All" : t}</button>`).join("")}</div>`;
const none = `<p class="none">Nothing matches that yet. Try another word, or tap All.</p>`;
const tile = r => `<button class="tile" data-a="open" data-x="${r.slug}">${pic(vessel(r))}<span><strong>${esc(r.title)}</strong><small>${esc(r.time.split(" · ").slice(0, 2).join(" · "))}</small>${inWeek(r.slug)}</span></button>`;
const shop = () => { let n = 0, t = 0; const g = Object.entries(SHOP).map(([k, l]) => `<section><h3>${k}</h3><ul class="ings">${l.map((s, i) => { const key = `b:${k}:${i}`; t++; if (S.done[key]) n++; const [a, b] = amt(s); return check(key, `<span class="am">${esc(a)}</span><span class="nm">${esc(b)}</span>`); }).join("")}</ul></section>`).join(""); return `<div class="shp"><div class="whd"><div><h1>Shopping list</h1><p>${n} of ${t} in the cart, for the week of Dec 21</p></div></div><div class="sgr">${g}<section class="tip"><h3>Plan ahead</h3>${TIPS.map(x => `<p>${x}</p>`).join("")}<h3>Already on hand</h3><p>${STAPLES}</p></section></div></div>`; };
const safe = `<p class="safe">Food safety: cook chicken and ground turkey to 165°F; refrigerate promptly and reheat leftovers to 165°F.</p>`;

/* ---------- the three designs ---------- */
const back = `<button class="bk" data-a="view" data-x="box">‹ Recipe box</button>`;
// Ingredients, steps and notes: tabs on a phone, side by side on a laptop. Used by Painted Pantry and Enamelware.
const cook = r => { const l = steps(r), n = l.length, i = Math.min(S.step[r.slug] ?? nextStep(r), n), end = i >= n;
      const tab = (k, t, c) => `<button data-a="tab" data-x="${k}" aria-pressed="${S.tab === k}">${t}${c ? ` <small>${c}</small>` : ""}</button>`;
  return `<div class="cook" data-tab="${S.tab}"><div class="sw" role="group" aria-label="Show">${tab("ing", "Ingredients", `${count("i", r, r.ingredients.length)}/${r.ingredients.length}`)}${tab("dir", "Steps", `${count("s", r, n)}/${n}`)}${tab("note", "Notes")}</div>
      <section class="pi">${hd("Ingredients", r, "i", r.ingredients.length)}${ings(r)}</section>
      <section class="pd">${S.all ? `<button class="lk" data-a="all">One step at a time</button>` : `<div class="rail">${l.map((_, k) => `<button data-a="goto" data-x="${k}" aria-label="Step ${k + 1}" class="${k < i ? "past" : k === i ? "now" : ""}">${k + 1}</button>`).join("")}</div>`}
      ${S.all ? dirs(r) : `<div class="one"><p class="wn">${end ? "All done" : `Step ${i + 1} of ${n}`}</p><p class="big">${end ? "Dinner’s ready. Call everyone to the table." : hot(l[i])}</p></div><div class="bar"><button class="tb" data-a="goto" data-x="${Math.max(0, i - 1)}" ${i ? "" : "disabled"}>Back</button><button class="go" ${end ? `data-a="goto" data-x="0"` : `data-a="next" data-x="${i}"`}>${end ? "Start over" : i === n - 1 ? "Finish" : "Next step"}</button></div>${!end && l[i + 1] ? `<p class="nx"><b>Next</b> ${esc(l[i + 1])}</p>` : ""}`}
      ${S.all ? "" : `<button class="lk" data-a="all">See all steps</button>`}</section>
      <section class="pn">${r.source ? `<p class="src">${esc(r.source)}</p>` : ""}${extras(r)}</section></div>`; };
const K = {
  enamel: {
    recipe: (r, d) => `<article class="rec"><div class="hero"><div class="pl">${plate(r)}</div><div class="tx">${d ? `<p class="wn">${when(d)}</p>` : back}<h2>${esc(r.title)}</h2><p class="tm">${esc(time(r))}</p>${tools(r)}</div></div>${cook(r)}</article>`,
    week() { const d = day(S.day); return `<div class="wk">${weekHd}<div class="plates">${WEEK.map(w => `<button data-a="day" data-x="${w.id}" aria-pressed="${w.id === S.day}" aria-label="${esc(`${w.name}: ${w.slug ? bySlug(w.slug).title : w.away}`)}" title="${esc(w.slug ? bySlug(w.slug).title : w.away)}"><span>${pic(w.slug ? meal(bySlug(w.slug)) : "house")}</span><b>${w.short}</b></button>`).join("")}</div></div>${d.slug ? this.recipe(bySlug(d.slug), d) : away(d)}`; },
    box: () => { const l = found(); return `${boxHd}${chips()}<div class="grid">${l.map(tile).join("") || none}</div>`; }
  },
  card: {
    recipe: (r, d) => `<article class="rec"><header>${pic(meal(r), "spot")}<div>${d ? `<p class="wn">${when(d)}</p>` : back}<h2>${esc(r.title)}</h2><p class="tm">${esc(time(r))}</p></div></header>${r.source ? `<p class="src">${esc(r.source)}</p>` : ""}${tools(r)}<div class="two"><section class="pi">${hd("Ingredients", r, "i", r.ingredients.length)}${ings(r)}</section><section class="pd">${hd("Directions", r, "s", r.steps.length)}${dirs(r)}</section></div>${extras(r)}</article>`,
    week() { const d = day(S.day); return `${weekHd}<div class="tabs">${WEEK.map(w => `<button data-a="day" data-x="${w.id}" aria-pressed="${w.id === S.day}" class="${w.slug ? "" : "off"}" aria-label="${w.name}"><b>${w.short}</b><small>${w.date}</small></button>`).join("")}</div><div class="stack">${d.slug ? this.recipe(bySlug(d.slug), d) : `<article class="rec"><header><p class="wn">${when(d)}</p><h2>${esc(d.away)}</h2></header>${away(d)}</article>`}</div>`; },
    box: () => { const G = [["Chicken", r => r.tags.includes("chicken")], ["Turkey", r => r.tags.includes("turkey")], ["Beef, pork and sausage", r => /beef|pork|sausage/.test(r.tags.join())], ["Pizza, sides and leftovers", () => true]]; let l = found(); const out = G.map(([t, f]) => { const a = l.filter(f); l = l.filter(r => !a.includes(r)); return a.length ? `<section class="file"><h2>${t}<small>${a.length}</small></h2><div>${a.map(r => `<button class="tile" data-a="open" data-x="${r.slug}"><strong>${esc(r.title)}</strong><small>${esc(r.time.split(" · ").slice(0, 2).join(" · "))}</small>${inWeek(r.slug)}</button>`).join("")}</div></section>` : ""; }).join(""); return `${boxHd}${chips()}<div class="files">${out || none}</div>`; }
  },
  pantry: {
    recipe: (r, d) => `<article class="rec">${d ? "" : back}<header><div class="pl">${plate(r)}</div><div class="tx">${d ? `<p class="wn">${when(d)}</p>` : ""}<h2>${esc(r.title)}</h2><p class="tm">${esc(time(r))}</p></div>${tools(r, flip)}</header>${cook(r)}</article>`,
    week() { const d = day(S.day); return `<div class="wall">${weekHd}<div class="props" aria-hidden="true">${["boards", "herb", "crock", "herb"].map(k => pic(k)).join("")}</div></div><div class="doors"><div>${WEEK.map(w => `<button data-a="day" data-x="${w.id}" aria-pressed="${w.id === S.day}" aria-label="${esc(`${w.name}: ${w.slug ? bySlug(w.slug).title : w.away}`)}" title="${esc(w.slug ? bySlug(w.slug).title : w.away)}"><b>${w.short}</b>${pic(w.slug ? meal(bySlug(w.slug)) : "house")}</button>`).join("")}</div></div>${d.slug ? this.recipe(bySlug(d.slug), d) : away(d)}`; },
    box: () => {
      const all = S.tag === "All" && !S.q.trim(); // searching or filtering always shows its matches
      let l = found();
      const groups = CUPS.map(([t, v, g]) => { const a = l.filter(r => !g || r.tags.includes(g)); l = l.filter(r => !a.includes(r)); return { t, v, a }; }).filter(g => g.a.length);
      const cup = ({ t, v, a }) => {
        const open = !all || !S.shut[v], head = `${pic(v)}<span>${t}</span><small>${a.length}</small>`;
        return `<section class="cup"><h2>${all ? `<button data-a="cup" data-x="${v}" aria-expanded="${open}" aria-controls="cup-${v}">${head}<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>` : head}</h2><div id="cup-${v}"${open ? "" : " hidden"}>${a.map(r => `<button class="tile" data-a="open" data-x="${r.slug}"><strong>${esc(r.title)}</strong><small>${esc(r.time.split(" · ").slice(0, 2).join(" · "))}</small>${inWeek(r.slug)}</button>`).join("")}</div></section>`;
      };
      // Two fixed columns on wide screens, split where they balance best, so closing a box never moves another to the other side.
      const size = g => g.reduce((n, x) => n + x.a.length + 1, 0);
      let cut = 1; for (let i = 1; i < groups.length; i++) if (Math.abs(size(groups.slice(0, i)) - size(groups.slice(i))) < Math.abs(size(groups.slice(0, cut)) - size(groups.slice(cut)))) cut = i;
      const any = groups.some(g => !S.shut[g.v]);
      return `${boxHd}${chips()}${all ? `<button class="lk cupall" data-a="cups" data-x="${any ? "shut" : "open"}">${any ? "Close all" : "Open all"}</button>` : ""}${groups.length ? `<div class="cups"><div>${groups.slice(0, cut).map(cup).join("")}</div><div>${groups.slice(cut).map(cup).join("")}</div></div>` : none}`;
    }
  }
};
const screen = (k, v) => v === "shop" ? shop() : v === "recipe" ? K[k].recipe(bySlug(S.slug)) : K[k][v]();
const kitchen = (k, v = S.v) => { const o = S.v; S.v = v; const h = `<div class="k ${k} ${S.night[k] ? "night" : ""} ${S.big ? "bigt" : ""} v-${v}"><header class="top"><button class="brand" data-a="view" data-x="week">Vernon Kitchen</button>${nav("nt")}</header><main>${screen(k, v)}${safe}</main>${nav("nb")}</div>`; S.v = o; return h; };

/* ---------- the comparison page ---------- */
const INFO = [
  { k: "enamel", name: "Enamelware", line: "White enamel, a cobalt rim and one tomato-red accent, like the camp plates in the cupboard.", best: "Closest to how the recipe page works now. Each day is a plate with a picture of its meal, and tonight’s recipe is right below.", new: "It now works like Painted Pantry: ingredients, steps and notes in tabs on a phone and side by side on a laptop, with a one-step-at-a-time view.", cost: "The dinner plate picture takes a little room above the recipe.", type: "Rokkitt and Figtree", sw: [["Cobalt", "#1d3f94"], ["Enamel", "#ffffff"], ["Tomato", "#c83a22"], ["Butter", "#ffd873"]] },
  { k: "card", name: "Sunday Card", line: "A yellowed recipe card on a faded gingham tablecloth, like a well-loved 1950s cookbook.", best: "The most nostalgic. Days are the tabs in the recipe tin, and the whole recipe sits on one card.", new: "Amounts sit alone in the left margin, so you can measure at a glance.", cost: "The longest scroll on a phone, about the same as today.", type: "Oleo Script and Domine", sw: [["Old paper", "#f1e2bd"], ["Tablecloth", "#e2cfa4"], ["Cookbook red", "#a92a20"], ["Kitchen teal", "#2f7470"]] },
  { k: "pantry", name: "Painted Pantry", line: "Fresh sage cupboards, white tile, a marble counter, aged brass, and herbs in terracotta.", best: "Finding things quickly. The week runs across the top (as cupboard doors on a laptop), and tonight’s recipe is right below.", new: "Steps open as a full list you can check off, or tap “One step at a time” for large type and a big Next button. On a phone, ingredients and notes are one tap away.", cost: "On a phone, you switch between steps and ingredients instead of scrolling past both.", type: "Vollkorn and Source Sans 3", sw: [["Cupboard", "#627a5e"], ["Tile", "#f5f6f0"], ["Aged brass", "#b08a4e"], ["Terracotta", "#b06f4b"], ["Cutting board", "#c1905f"], ["Basil", "#728f45"]] }
];
const kit = k => `<div class="k ${k} ${S.night[k] ? "night" : ""} kit"><div><button class="go" tabindex="-1">Mark as cooked</button><button class="tb" tabindex="-1">Bigger text</button></div><ul class="ings"><li><span class="ck" data-on><i></i><span class="am">3 lb</span><span class="nm">sweet potatoes</span></span></li><li><span class="ck"><i></i><span class="am">2 cups</span><span class="nm">almond flour</span></span></li></ul><ol class="dirs"><li><span class="st now"><i>2</i><span>Roast <b>25–30 minutes</b>, flipping halfway through.</span></span></li></ol></div>`;
const home = () => { const night = S.night; S.night = {}; const h = `<header class="hh"><h1>Three farmhouse looks for Vernon Kitchen</h1><p>Each one is a working mockup with this week’s real dinners. Open one, tap around, and try it on your phone at the stove. Every look also has an evening version, on the button at the top.</p></header>${INFO.map(o => `<section class="look l-${o.k} ${S.night[o.k] ? "night" : ""}"><div class="in"><div class="say"><h2>${o.name}</h2><p class="ln">${o.line}</p><button class="open" data-a="design" data-x="${o.k}">Open ${o.name}</button><dl><div><dt>Good for</dt><dd>${o.best}</dd></div><div><dt>What’s new</dt><dd>${o.new}</dd></div><div><dt>Trade-off</dt><dd>${o.cost}</dd></div></dl></div>
<div class="shots" inert aria-hidden="true"><div class="lap"><div class="fr">${kitchen(o.k, "week")}</div></div><div class="ph"><div class="fr">${kitchen(o.k, "week")}</div></div></div></div>
<div class="in sys"><div><h3>Colors</h3><div class="sws">${o.sw.map(([n, c]) => `<div><i style="background:${c}"></i>${n}<small>${c}</small></div>`).join("")}</div></div><div class="ty"><h3>Type</h3><p class="t1">Pass the biscuits</p><p>${o.type}. Recipe text is 17px or larger.</p></div><div inert><h3>Parts</h3>${kit(o.k)}</div></div></section>`).join("")}<footer class="hf"><p>In these mockups, only this week’s five dinners open from the recipe box, and “Keep screen on” is a button for show. The shopping list is this week’s shopping plan split into items to check off. Checkmarks stay on your own phone or computer.</p></footer>`; S.night = night; return h; };

/* ---------- render, route, events ---------- */
const app = $("#app"), rev = $("#rev"), toast = $("#toast");
let last = "", tid;
const say = t => { toast.textContent = t; toast.classList.add("on"); clearTimeout(tid); tid = setTimeout(() => toast.classList.remove("on"), 2600); };
const bar = () => `<button class="all" data-a="home">‹ All looks</button><div class="pick" role="group" aria-label="Design">${INFO.map(o => `<button data-a="design" data-x="${o.k}" aria-pressed="${S.d === o.k}"><span class="lg">${o.name}</span><span class="sm">${{ enamel: "Enamel", card: "Card", pantry: "Pantry" }[o.k]}</span></button>`).join("")}</div><button class="opt" data-a="night" aria-pressed="${!!S.night[S.d]}">Evening</button><button class="opt wide" data-a="phone" aria-pressed="${S.phone}">Phone size</button>`;
function draw() {
  const key = S.d + S.v + S.slug + S.phone, sc = $(".frame");
  const keep = key === last, y = scrollY, fy = sc ? sc.scrollTop : 0;
  const cx = [...app.querySelectorAll(".chips")].map(e => e.scrollLeft);
  const f = document.activeElement, fa = f && f.dataset && f.dataset.a ? [f.dataset.a, f.dataset.x] : null;
  document.body.dataset.d = S.d;
  if (S.d === "home") { rev.hidden = true; app.innerHTML = home(); }
  else { rev.hidden = false; rev.innerHTML = bar(); app.innerHTML = `<div class="${S.phone ? "frame" : "full"}">${kitchen(S.d)}</div>`; }
  const q = $("[data-q]", app); if (q) q.value = S.q;
  app.querySelectorAll(".chips").forEach((e, i) => { if (keep) e.scrollLeft = cx[i] || 0; });
  if (keep) { scrollTo(0, y); const n = $(".frame"); if (n) n.scrollTop = fy; } else scrollTo(0, 0);
  if (fa) { const n = [...document.querySelectorAll("[data-a]")].find(e => e.dataset.a === fa[0] && e.dataset.x === fa[1] && !e.closest("[inert]")); if (n) n.focus({ preventScroll: true }); }
  last = key; save();
}
// After a tap, bring the whole step and its buttons into view if the bottom nav hides them.
const settle = () => { const b = $("#app .cook .bar"), c = $("#app .cook"); if (!b || !c || !b.offsetParent) return; const n = $("#app .nb"), end = n && n.offsetParent ? n.getBoundingClientRect().top : innerHeight; if (b.getBoundingClientRect().bottom > end) c.scrollIntoView({ block: "start" }); };
const go = () => { const h = S.d === "home" ? "looks" : `${S.d}-${S.v}`; if (location.hash.slice(1) !== h) location.hash = h; else draw(); };
const route = () => { const [d, v] = location.hash.slice(1).split("-"); if (K[d]) { S.d = d; S.v = ["week", "recipe", "box", "shop"].includes(v) ? v : "week"; } else S.d = "home"; draw(); };
const cur = () => S.v === "week" ? day(S.day).slug : S.slug; // the recipe on screen
const A = {
  home() { S.d = "home"; go(); },
  design(x) { if (S.d === "home") S.v = "week"; S.d = x; go(); },
  view(x) { S.v = x; go(); },
  open(x) { if (!FULL[x]) return say("In the mockup, only this week’s five dinners open."); S.slug = x; S.m = 0; S.tab = "ing"; S.v = "recipe"; go(); },
  day(x) { S.day = x; S.m = 0; S.tab = "ing"; draw(); },
  tick(x) { if (S.done[x]) delete S.done[x]; else S.done[x] = 1; draw(); },
  clear(x) { for (const k in S.done) if (k.slice(2).startsWith(x + ":")) delete S.done[k]; delete S.step[x]; draw(); say("Checkmarks cleared."); },
  method(x) {
    S.m = +x; draw();
    const i = $("#app .flip i");
    if (i && !matchMedia("(prefers-reduced-motion: reduce)").matches) i.animate([{ "--at": S.m ? "0px" : "22px" }, { "--at": S.m ? "22px" : "0px" }], { duration: 160, easing: "ease-out" });
  },
  cup(x) { if (S.shut[x]) delete S.shut[x]; else S.shut[x] = 1; draw(); },
  cups(x) { S.shut = x === "shut" ? Object.fromEntries(CUPS.map(c => [c[1], 1])) : {}; draw(); },
  tag(x) { S.tag = x; draw(); },
  big() { S.big = !S.big; draw(); }, awake() { S.awake = !S.awake; draw(); },
  night() { S.night[S.d] = !S.night[S.d]; draw(); }, phone() { S.phone = !S.phone; draw(); },
  goto(x) { S.step[cur()] = +x; S.all = false; draw(); settle(); },
  next(x) { S.done[`s:${cur()}:${x}`] = 1; S.step[cur()] = +x + 1; S.all = false; draw(); settle(); },
  all() { S.all = !S.all; delete S.step[cur()]; draw(); if (!S.all) settle(); }, tab(x) { S.tab = x; draw(); settle(); },
  soon() { say("The mockup has this week only."); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) A[b.dataset.a](b.dataset.x); });
document.addEventListener("input", e => { if (!e.target.matches("[data-q]")) return; S.q = e.target.value; const p = e.target.selectionStart; draw(); const q = $("[data-q]", app); q.focus({ preventScroll: true }); try { q.setSelectionRange(p, p); } catch (_) {} });
addEventListener("hashchange", route);
route();
}
