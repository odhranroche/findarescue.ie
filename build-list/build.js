// Builds the downloadable list of rescues (rescues.html) and its download (rescues.json).
//
// Run it after changing resources.js. From the findarescue.ie folder:
//   node build-list/build.js
//
// It reads resources.js, translations.js and index.html (for the menu and footer) and
// changes only those two files in public_html. The styles are in list.css, beside this file.
const fs = require("fs"), path = require("path"), vm = require("vm");
const site = path.join(__dirname, "..", "public_html"), out = site;
const read = f => fs.readFileSync(path.join(site, f), "utf8");

// ---------- Read the site's data ----------
const box = { window: { location: { search: "" } }, localStorage: { getItem() {}, setItem() {} }, document: { addEventListener() {} }, URLSearchParams };
vm.createContext(box);
vm.runInContext(read("resources.js"), box);
vm.runInContext(read("translations.js") + "\nthis.translations = translations;", box);
const { resources, translations: T } = box;

const PROVINCES = ["Connacht", "Leinster", "Munster", "Ulster"];
const COUNTIES = ["Antrim", "Armagh", "Carlow", "Cavan", "Clare", "Cork", "Derry", "Donegal", "Down", "Dublin", "Fermanagh", "Galway", "Kerry", "Kildare", "Kilkenny", "Laois", "Leitrim", "Limerick", "Longford", "Louth", "Mayo", "Meath", "Monaghan", "Offaly", "Roscommon", "Sligo", "Tipperary", "Tyrone", "Waterford", "Westmeath", "Wexford", "Wicklow"];
const ANIMALS = { Dogs: "catDogs", Cats: "catCats", Birds: "catBirds", "Small Animals": "catSmallAnimals", Equines: "catEquines", Wildlife: "catWildlife" };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const i18n = (key, tag = "span", attrs = "") => `<${tag}${attrs} data-i18n="${key}">${esc(T.en[key])}</${tag}>`;
const both = (en, ga, tag = "span") => `<${tag} class="en">${esc(en)}</${tag}><${tag} class="ga" lang="ga">${esc(ga)}</${tag}>`;
const count = n => n === 1 ? both(T.en.resultsCountOne, T.ga.resultsCountOne) : both(T.en.resultsCount.replace("{n}", n), T.ga.resultsCount.replace("{n}", n));

// ---------- Tidy each listing ----------
// "May be inactive" is stored as a trailing " *" on the name or a leading "**note**" (see parseStatus in app.js)
const NOTE = /^\s*\*\*(.+?)\*\*\s*/;
const list = resources.map(r => ({
  name: r.title.replace(/\s*\*+\s*$/, ""),
  description: r.description.replace(NOTE, ""),
  description_ga: (r.description_ga || "").replace(NOTE, ""),
  animals: [].concat(r.category),
  counties: r.tags.filter(t => COUNTIES.includes(t)),
  provinces: r.tags.filter(t => PROVINCES.includes(t)),
  national: r.tags.includes("National"),
  website: r.website || null,
  facebook: r.facebook || null,
  instagram: r.instagram || null,
  charityNumber: r.rcn || null,
  mayBeInactive: /\*\s*$/.test(r.title) || NOTE.test(r.description),
  _url: r.url
})).sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

// ---------- Checks: stop rather than publish something wrong ----------
const problems = [];
const ids = new Set();
for (const r of list) {
  r._id = slug(r.name);
  if (ids.has(r._id) || COUNTIES.map(slug).includes(r._id)) problems.push(`Two entries share the address #${r._id}`);
  ids.add(r._id);
  if (!r.counties.length && !r.national) problems.push(`${r.name}: no county and not National`);
  if (r.animals.some(a => !ANIMALS[a])) problems.push(`${r.name}: unknown animal type`);
  for (const u of [r._url, r.website, r.facebook, r.instagram]) if (u && !/^https?:\/\//.test(u)) problems.push(`${r.name}: odd link ${u}`);
  if (![r.website, r.facebook, r.instagram].includes(r._url)) problems.push(`${r.name}: main link isn't its website, Facebook or Instagram`);
  if (/\*/.test(r.name + r.description + r.description_ga)) problems.push(`${r.name}: stray asterisk`);
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

// ---------- rescues.json ----------
const updated = fs.statSync(path.join(site, "resources.js")).mtime;
const iso = [updated.getFullYear(), updated.getMonth() + 1, updated.getDate()].map(n => String(n).padStart(2, "0")).join("-");
const json = JSON.stringify({
  name: "FindARescue.ie downloadable list of rescues",
  source: "https://findarescue.ie/",
  contact: "info@findarescue.ie",
  updated: iso,
  note: T.en.heroTrust,
  count: list.length,
  rescues: list.map(r => Object.fromEntries(Object.entries(r).filter(([k]) => k[0] !== "_")))
}, null, 2) + "\n";
fs.writeFileSync(path.join(out, "rescues.json"), json);

// ---------- rescues.html ----------
// Each organisation appears in full once: under National if it covers the whole country, otherwise
// under its first county. Its other counties point to it with a "See also" link.
const home = r => r.national ? "National" : r.counties[0];
const sections = ["National", ...COUNTIES].map(place => ({
  place, id: slug(place), key: "loc" + place,
  full: list.filter(r => home(r) === place),
  also: list.filter(r => home(r) !== place && r.counties.includes(place))
})).filter(s => s.full.length + s.also.length);

const places = r => [...r.counties, ...(r.national ? ["National"] : [])]; // shown when there is more than one, in the same order as the cards
const link = (href, inner, prop) => `<a href="${esc(href)}"${prop ? ` itemprop="${prop}"` : ""} target="_blank" rel="noopener noreferrer">${inner}</a>`;
const entry = r => `
          <li class="entry" id="${r._id}" itemscope itemtype="https://schema.org/Organization">
            <h3 itemprop="name">${link(r._url, esc(r.name), "url")}</h3>${r.mayBeInactive ? `
            <p class="badge badge-warn">${i18n("inactiveLabel")}</p>` : ""}
            <div itemprop="description">${r.description_ga ? both(r.description, r.description_ga, "p") : `<p>${esc(r.description)}</p>`}</div>
            ${places(r).length > 1 ? `<p class="facts">${i18n("cardLocationLabel")} ${places(r).map(p => i18n("loc" + p)).join(", ")}</p>
            ` : ""}<p class="facts">${i18n("cardAnimalsLabel")} ${r.animals.map(a => i18n(ANIMALS[a])).join(", ")}</p>${r.charityNumber ? `
            <p class="facts">${i18n("charityBadgeTooltip").replace(/:\s*<\/span>/, ":</span>")} ${esc(r.charityNumber)}</p>` : ""}
            <p class="links">${[["website", "websiteLink"], ["facebook", "facebookLink"], ["instagram", "instagramLink"]].filter(([f]) => r[f]).map(([f, key]) => link(r[f], i18n(key), f === "website" ? "" : "sameAs")).join(" ")}</p>
          </li>`;
const section = s => `
      <section class="county" id="${s.id}" aria-labelledby="${s.id}-name">
        <div class="county-label">
          <h2 class="section-title" id="${s.id}-name" data-i18n="${s.key}">${esc(T.en[s.key])}</h2>
          <p>${count(s.full.length + s.also.length)}</p>
          <a class="back" href="#counties" data-i18n="listBack">${esc(T.en.listBack)}</a>
        </div>
        <div>${s.full.length ? `
          <ul class="entries">${s.full.map(entry).join("")}
          </ul>` : ""}${s.also.length ? `
          <p class="also">${i18n("listSeeAlso")} ${s.also.map(r => `<a href="#${r._id}">${esc(r.name)}</a>`).join(", ")}</p>` : ""}
        </div>
      </section>`;

const day = (locale) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
const index = read("index.html");
const part = (re, name) => { const m = index.match(re); if (!m) throw new Error("Could not find the " + name + " in index.html"); return m[0]; };
const header = part(/<header class="nav-header">[\s\S]*?<\/header>/, "header").replace(' class="active" aria-current="page"', "");
const footer = part(/<footer class="site-footer">[\s\S]*?<\/footer>/, "footer")
  .replace('<a href="rescues.html"', '<a href="rescues.html" aria-current="page"')
  .replace(/<button[^>]*data-open-safety[^>]*>.*?<\/button>/, `<a href="index.html#safety" data-i18n="safetyLinkText">${esc(T.en.safetyLinkText)}</a>`);
const analytics = part(/<!-- Google tag[\s\S]*?gtag\('config'[\s\S]*?<\/script>/, "analytics tag");
const inkCss = part(/ink\.css\?v=\d+/, "ink.css number");
const trans = part(/translations\.js\?v=\d+/, "translations.js number");

const html = `<!DOCTYPE html>
<!-- Made by build-list/build.js. Don't edit this file: change resources.js, then run the script again. -->
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Downloadable list of rescues from FindARescue.ie: every organisation on one page, sorted by county.">
  <meta name="theme-color" content="#FCF9F1">

  <title data-i18n="pageTitleList">${esc(T.en.pageTitleList)}</title>
  <!-- Asks search engines to show the homepage, which holds the same listings, instead of this page -->
  <link rel="canonical" href="https://findarescue.ie/">
  <link rel="alternate" type="application/json" href="rescues.json" title="${esc(T.en.navList)}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&amp;family=Patrick+Hand&amp;display=swap">
  <link rel="icon" type="image/png" sizes="32x32" href="images/tab-icon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="images/tab-icon.png">
  <link rel="apple-touch-icon" href="images/apple-touch-icon.png">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="${inkCss}">
  <style>
${fs.readFileSync(path.join(__dirname, "list.css"), "utf8").trimEnd().replace(/^(?=.)/gm, "    ")}
  </style>

  ${analytics}
</head>
<body class="page-list">

<a class="skip-link" href="#counties" data-i18n="skipToResults">${esc(T.en.skipToResults)}</a>

${header}

<main id="main">
  <section class="hero about-hero">
    <div class="container list-top">
      <div class="hero-copy">
        <h1 class="hero-title" data-i18n="navList">${esc(T.en.navList)}</h1>
        <p class="hero-lede">${i18n("listIntro")}</p>
        <a class="btn btn-secondary home-button" href="index.html"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4.5M11 5l-7 7 7 7"/></svg>${i18n("listBackHome")}</a>
        <p class="trust">${i18n("heroTrust")} <a href="index.html#safety" data-i18n="safetyLinkText">${T.en.safetyLinkText}</a></p>
      </div>
      <div class="panel download">
        <h2 data-i18n="listDownloadTitle">${esc(T.en.listDownloadTitle)}</h2>
        <p data-i18n="listDownloadText">${esc(T.en.listDownloadText)}</p>
        <a class="btn btn-primary" id="downloadJson" href="rescues.json?v=${iso}" download="findarescue-rescues.json" data-i18n="listDownloadButton">${esc(T.en.listDownloadButton)}</a>
        <p class="facts">${count(list.length)}, ${Math.round(Buffer.byteLength(json) / 1024)} KB. ${i18n("listUpdated")} ${both(day("en-IE"), day("ga-IE"))}.</p>
      </div>
    </div>
  </section>

  <div class="container">
    <nav class="counties" id="counties" aria-labelledby="counties-name">
      <h2 class="section-title" id="counties-name" data-i18n="listJump">${esc(T.en.listJump)}</h2>
      <ul>
${sections.map(s => `        <li><a class="tag ${s.place === "National" ? "tag-teal" : "tag-blue"}" href="#${s.id}" data-i18n="${s.key}">${esc(T.en[s.key])}</a></li>`).join("\n")}
      </ul>
    </nav>
${sections.map(section).join("\n")}
  </div>
</main>

${footer}

<!-- Only for the language switch. The list itself needs no JavaScript. -->
<script src="${trans}"></script>

</body>
</html>
`;
fs.writeFileSync(path.join(out, "rescues.html"), html);

const shown = (html.match(/class="entry"/g) || []).length;
if (shown !== resources.length) throw new Error(`Page shows ${shown} of ${resources.length}`);
console.log(`${shown} listings, ${sections.length} sections, page ${Math.round(html.length / 1024)} KB, JSON ${Math.round(json.length / 1024)} KB`);
