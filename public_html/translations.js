// ==========================================================================
// FindARescue.ie — Translations and language switching (all pages)
// ==========================================================================
// How it works
// - Every UI string lives here under a short key, once in "en" and once in
//   "ga". Both objects must have the same keys.
// - HTML opts in with attributes, applied by applyTranslations():
//     data-i18n="key"             → element text
//     data-i18n-placeholder="key" → input placeholder
//     data-i18n-aria="key"        → aria-label (icon-only buttons, groups)
//     data-i18n-alt="key"         → image description
//     data-i18n-title="key"       → title attribute (the map frame)
//     data-src-en / data-src-ga   → image swapped per language (logos)
// - t("key") returns the string for the current language, falling back to
//   English, then to the key itself. It is used with textContent, so strings
//   must be plain text — no HTML.
// - Rescue descriptions are translated per entry in resources.js with an
//   optional "description_ga" field; English is shown when it's missing.
//
// Irish is only added once it has been approved. A "ga" value that is still
// an English placeholder is marked  // TODO (ga)  — search for that marker.
// ==========================================================================

const translations = {
  en: {
    // Navigation
    navHome: "Home",
    navMap: "Map",
    navAbout: "About",
    langToggleAriaEn: "Switch to Irish",
    langToggleAriaGa: "Switch to English",

    // index.html — header
    homeTagline: "Ireland's most comprehensive animal rescue database.",
    homeFeedback: "Feedback and queries: info@findarescue.ie", // unused: kept for reuse
    safetyLinkText: "Online safety information",

    // index.html — safety modal
    safetyModalTitle: "Online safety policy",
    safetyModalP1: "FindARescue.ie helps connect people with animal rescues and rehoming organisations. We do not vet, endorse, or verify the organisations listed on this website.",
    safetyModalP2: "Before donating, adopting, fostering, or sharing personal information, we recommend that you:",
    safetyModalLi1: "Research the organisation independently.",
    safetyModalLi4: "Ask questions about the animal's history, health, and care.",
    safetyModalLi6: "Visit the rescue or arrange a video call if possible.",
    safetyModalLi7: "Be cautious of requests for unusual payment methods or urgent payments.",
    safetyModalLi8: "Never share sensitive financial or personal information unless necessary and you are confident the organisation is legitimate.",
    safetyModalP3: "If something seems suspicious, trust your judgement and discontinue contact.",
    safetyModalP4: "FindARescue.ie is not responsible for transactions, agreements, communications, or disputes between users and organisations listed on the site.",

    // index.html — search & filters
    searchPlaceholder: "Search rescues…",
    searchInfoTooltip: "Type keywords to find specific organisations. You can also filter by category or location.", // unused: kept for reuse
    filterLocationDefault: "Filter by location",
    filterAllLocations: "All locations", // unused: kept for reuse
    locationClearAll: "Clear all",
    locationDone: "Done",
    locationRemove: "Remove",
    resetTooltip: "Reset filters.", // unused: kept for reuse
    noResults: "No resources found. Try resetting the filter options by clicking \ud83d\udd04.", // unused: kept for reuse
    websiteLink: "Website",
    linkUnavailable: "not available",
    facebookLink: "Facebook",
    instagramLink: "Instagram",
    charityBadgeTooltip: "Registered charity number: ",

    // Categories
    catAll: "All",
    catDogs: "Dogs",
    catCats: "Cats",
    catBirds: "Birds",
    catSmallAnimals: "Small animals",
    catEquines: "Equines",
    catWildlife: "Wildlife",

    // Location filter dropdown — provinces + all 32 counties (+ NI note not needed, values stay English for data matching)
    locConnacht: "Connacht",
    locLeinster: "Leinster",
    locMunster: "Munster",
    locUlster: "Ulster",
    locAntrim: "Antrim",
    locArmagh: "Armagh",
    locCarlow: "Carlow",
    locCavan: "Cavan",
    locClare: "Clare",
    locCork: "Cork",
    locDerry: "Derry",
    locDonegal: "Donegal",
    locDown: "Down",
    locDublin: "Dublin",
    locFermanagh: "Fermanagh",
    locGalway: "Galway",
    locKerry: "Kerry",
    locKildare: "Kildare",
    locKilkenny: "Kilkenny",
    locLaois: "Laois",
    locLeitrim: "Leitrim",
    locLimerick: "Limerick",
    locLongford: "Longford",
    locLouth: "Louth",
    locMayo: "Mayo",
    locMeath: "Meath",
    locMonaghan: "Monaghan",
    locOffaly: "Offaly",
    locRoscommon: "Roscommon",
    locSligo: "Sligo",
    locTipperary: "Tipperary",
    locTyrone: "Tyrone",
    locWaterford: "Waterford",
    locWestmeath: "Westmeath",
    locWexford: "Wexford",
    locWicklow: "Wicklow",
    locNational: "National",

    // Footer
    footerCopyright: "Copyright FindARescue.ie 2026",

    // overlay.html (map disclaimer)
    overlayNote: "Note:",
    overlayText: "Rescue coordinates are approximate. They do not reflect the exact location of rescues. Contact the rescue organisation to get the actual location.",

    // about.html
    aboutPageTitle: "About FindARescue.ie",
    aboutIntro: "FindARescue.ie is Ireland's most comprehensive database of animal rescue organisations, shelters, and welfare groups. Our mission is to:",
    aboutMissionLine1: "Promote the incredible work of animal rescue organisations across Ireland",
    aboutMissionLine2: "Encourage pet adoption instead of purchasing",
    aboutMissionLine3: "Raise awareness of local wildlife welfare groups",
    aboutGoalLabel: "Our goal:",
    aboutGoalText: "To make it as easy as possible for people to find, support, and connect with animal rescue organisations throughout Ireland.",
    aboutWhoTitle: "Who we are",
    aboutWhoP1: "FindARescue.ie is a private, fully volunteer-led project. We don't receive any funding, grants, or sponsorships. We do not advertise and we do not sell any user data.",
    aboutWhoP2: "I created this website as a passion project after working with many amazing animal rescues and seeing how dedicated and hardworking these organisations are. Even though they work night and day to support animals, they never have enough support or resources.",
    aboutWhoP3: "My goal is to shine a light on these organisations and ensure that the public is aware of the great work that animal rescue groups do. In turn I hope we can get more animals adopted instead of bought, more donations, more volunteers, and more support for animal welfare in general.",
    aboutWhoP4: "NB: FindARescue.ie is not a rescue or charity organisation and we will never reach out asking for donations. Report any suspicious messages immediately.",
    aboutPhotoCaption: "Me and foster dog Toast.",
    aboutForWhoTitle: "Who this website is for",
    aboutForWhoIntro: "This website is helpful for many people, including:",
    aboutForWhoLi1: "Prospective pet adopters or foster homes",
    aboutForWhoLi2: "People looking to surrender an animal",
    aboutForWhoLi3: "Anyone who has encountered injured wildlife",
    aboutForWhoLi4: "Animal rescue donors and volunteers",
    aboutForWhoLi5: "Animal welfare advocates",
    aboutNotForIntro: "We generally do not cover any corporate activity, including:",
    aboutNotForLi1: "Animal breeding, buying, selling",
    aboutNotForLi2: "Pet shops",
    aboutNotForLi3: "Service animals",
    aboutNotForLi4: "Grooming, walking, or training services",
    aboutNotForLi5: "Pest control",
    aboutContactTitle: "Contact us",
    aboutContactIntro: "If you're an animal rescue organisation that's not yet listed on our platform, or if you notice any information that needs updating, please get in touch. We're continuously expanding our database to ensure it remains the most comprehensive resource for animal rescue in Ireland.",
    aboutContactEmail: "Email: info@findarescue.ie", // unused: kept for reuse
    aboutContactInstagram: "Instagram:", // unused: kept for reuse
    aboutContactFeedback: "We'd love to hear your feedback, suggestions, or any questions you might have.",
    aboutSupportTitle: "Support us",
    aboutSupportIntro: "FindARescue.ie is run entirely by myself with no advertising or sponsorship. Keeping the site online does come with a small cost each year:",
    aboutSupportHosting: "Hosting \u2014 \u20ac114.38 / year",
    aboutSupportDomain: "Domain \u2014 \u20ac36.99 / year",
    aboutSupportOutro: "If you'd like to help keep FindARescue.ie running, even a small contribution helps. Every cent goes directly towards running costs \u2014 nothing else.",
    aboutTrackerLabel: "2026 running costs",
    aboutTrackerGoal: "Goal: \u20ac150",
    aboutBmcNote: "No account needed \u2014 any amount is greatly appreciated! \u2615",

    // Redesign (2026) — new UI strings
    skipToResults: "Skip to results",
    skipToContent: "Skip to content",
    heroTitle: "Find an animal rescue near you",
    heroTrust: "Listings aren't vetted or endorsed.",
    searchClear: "Clear search",
    categoriesLabel: "Animal type",
    resultsCount: "{n} organisations",
    resultsCountOne: "1 organisation",
    clearFilters: "Clear filters",
    noResultsTitle: "No rescues match your search",
    noResultsHint: "Try a different word or county, or clear your filters to see every organisation.",
    charityBadgeLabel: "Registered charity",
    charityCopyHint: "Click to copy",
    charityCopied: "Copied",
    inactiveLabel: "May be inactive",
    cardAnimalsLabel: "Mostly works with:",
    cardLocationLabel: "Location:",
    closeLabel: "Close",
    footerTagline: "A free, volunteer-run directory of animal rescues across all 32 counties.",
    footerValues: "No ads · No sponsorship · No data sold",
    footerExplore: "Explore",
    footerContact: "Contact",
    mapTitle: "Rescue map",
    mapBrowseList: "Browse as a list",
    mapLoading: "Loading map…",
    mapDismiss: "Dismiss",
    aboutBmcButton: "Buy me a coffee",
    aboutRaised: "raised",
    aboutContributorsTitle: "Contributors",
    aboutContributorsIntro: "I am so grateful to everyone who has contributed to FindARescue. These lovely people all helped the development of the website and I am extremely thankful for them:",
    aboutDonorsTitle: "Donors",
    aboutTranslatorsTitle: "Translators",
    notFoundTitle: "Page not found",
    notFoundText: "There's nothing at this address. It may have a typo, or the page may have moved.",

    // Screen reader labels and browser tab names
    homeLinkLabel: "FindARescue.ie home",
    mainMenuLabel: "Main",
    footerMenuLabel: "Footer",
    aboutPhotoAlt: "Photo of author and dog Toast",
    mapFrameTitle: "Map of animal rescues in Ireland",
    aboutTrackerAria: "Fundraising progress",
    aboutBmcAria: "Support FindARescue.ie on Buy Me a Coffee",
    pageTitleHome: "FindARescue.ie | Find Animal Rescues Across Ireland",
    pageTitleMap: "Animal Rescue Map Ireland | FindARescue.ie",
    pageTitleAbout: "About Us | FindARescue.ie – Ireland's Animal Rescue Database",
    pageTitleNotFound: "Page not found | FindARescue.ie",

    // rescues.html (downloadable list of rescues)
    pageTitleList: "Downloadable List of Rescues | FindARescue.ie",
    navList: "Downloadable list of rescues",
    listIntro: "Every organisation on FindARescue.ie on one page, sorted by county.",
    listBackHome: "Back to Home",
    listDownloadTitle: "Download the list",
    listDownloadText: "One JSON file with each organisation's name, description, location, animals, links and charity number.",
    listDownloadButton: "Download JSON",
    listUpdated: "Updated",
    listJump: "Jump to a county",
    listBack: "All counties",
    listSeeAlso: "See also:",
  },
  // ga version 3 - 26 Dec 2026
  ga: {
    // Navigation
    navHome: "Baile",
    navMap: "Léarscáil",
    navAbout: "Faoi",
    langToggleAriaEn: "Aistrigh go Gaeilge",
    langToggleAriaGa: "Aistrigh go Béarla",

    // index.html — header
    homeTagline: "An bunachar sonraí tarrthála ainmhithe is cuimsithí in Éirinn.",
    homeFeedback: "Aiseolas agus ceisteanna: info@findarescue.ie",
    safetyLinkText: "Eolas sábháilteachta ar líne",

    // index.html — safety modal
    safetyModalTitle: "Beartas Sábháilteachta ar Líne",
    safetyModalP1: "Cuidíonn FindARescue.ie le daoine a nascadh le heagraíochtaí tarrthála agus athlonnaithe ainmhithe. Ní dhéanaimid grinnfhiosrú, moladh, ná fíorú ar na heagraíochtaí atá liostaithe ar an suíomh gréasáin seo.",
    safetyModalP2: "Sula ndéanann tú síntiús, uchtú, altram, nó eolas pearsanta a roinnt, molaimid duit:",
    safetyModalLi1: "Déan taighde neamhspleách ar an eagraíocht.",
    safetyModalLi4: "Cuir ceisteanna faoi stair, sláinte, agus cúram an ainmhí.",
    safetyModalLi6: "Tabhair cuairt ar an eagraíocht nó socraigh físghlaoch más féidir.",
    safetyModalLi7: "Bí airdeallach faoi iarratais ar mhodhanna íocaíochta neamhghnácha nó ar íocaíochtaí práinneacha.",
    safetyModalLi8: "Ná roinn faisnéis íogair airgeadais nó eolas pearsanta go deo mura bhfuil sé riachtanach agus tú cinnte go bhfuil an eagraíocht dlisteanach.",
    safetyModalP3: "Má cheapann tú go bhfuil rud éigin amhrasach, téigh i muinín do bhreithiúnais féin agus cuir deireadh leis an teagmháil.",
    safetyModalP4: "Níl FindARescue.ie freagrach as idirbhearta, comhaontuithe, cumarsáid, ná aighneas idir úsáideoirí agus eagraíochtaí atá liostaithe ar an suíomh.",

    // index.html — search & filters
    searchPlaceholder: "Cuardaigh tarrthálacha...",
    searchInfoTooltip: "Úsáid eochairfhocail chun eagraíochtaí ar leith a aimsiú. Is féidir leat scagadh a dhéanamh ar thorthaí de réir catagóire nó suímh freisin.",
    filterLocationDefault: "Scag de réir suímh",
    filterAllLocations: "Gach suíomh",
    locationClearAll: "Glan gach rud",
    locationDone: "Déanta",
    locationRemove: "Bain",
    resetTooltip: "Athshocraigh na scagairí.",
    noResults: "Níor aimsíodh aon acmhainní. Bain triail as na roghanna scagtha a athshocrú tríd an 🔄 a chliceáil.",
    websiteLink: "Suíomh Gréasáin",
    linkUnavailable: "níl sé le fáil",
    facebookLink: "Facebook",
    instagramLink: "Instagram",
    charityBadgeTooltip: "Uimhir Charthanais Chláraithe:",

    // Categories
    catAll: "Uile",
    catDogs: "Madraí",
    catCats: "Cait",
    catBirds: "Éin",
    catSmallAnimals: "Ainmhithe Beaga",
    catEquines: "Capaill",
    catWildlife: "Fiadhúlra",

    // Location filter dropdown — provinces + all 32 counties (+ NI note not needed, values stay English for data matching)
    locConnacht: "Connachta",
    locLeinster: "Laighin",
    locMunster: "An Mhumhain",
    locUlster: "Ulaidh",
    locAntrim: "Aontroim",
    locArmagh: "Ard Mhacha",
    locCarlow: "Ceatharlach",
    locCavan: "An Cabhán",
    locClare: "An Clár",
    locCork: "Corcaigh",
    locDerry: "Doire",
    locDonegal: "Dún na nGall",
    locDown: "An Dún",
    locDublin: "Baile Átha Cliath",
    locFermanagh: "Fear Manach",
    locGalway: "Gaillimh",
    locKerry: "Ciarraí",
    locKildare: "Cill Dara",
    locKilkenny: "Cill Chainnigh",
    locLaois: "Laois",
    locLeitrim: "Liatroim",
    locLimerick: "Luimneach",
    locLongford: "An Longfort",
    locLouth: "Lú",
    locMayo: "Maigh Eo",
    locMeath: "An Mhí",
    locMonaghan: "Muineachán",
    locOffaly: "Uíbh Fhailí",
    locRoscommon: "Ros Comáin",
    locSligo: "Sligeach",
    locTipperary: "Tiobraid Árann",
    locTyrone: "Tír Eoghain",
    locWaterford: "Port Láirge",
    locWestmeath: "An Iarmhí",
    locWexford: "Loch Garman",
    locWicklow: "Cill Mhantáin",
    locNational: "Ar fud na tíre",

    // Footer
    footerCopyright: "Cóipcheart FindARescue.ie 2026",

    // overlay.html (map disclaimer)
    overlayNote: "Nóta:",
    overlayText: "Níl comhordanáidí na dtarrthálacha ach neasach. Ní léiríonn siad suíomh cruinn na dtarrthálacha. Déan teagmháil leis an eagraíocht tarrthála chun an suíomh iarbhír a fháil.",

    // about.html
    aboutPageTitle: "Eolas faoi FindARescue.ie",
    aboutIntro: "Is é FindARescue.ie an bunachar sonraí is cuimsithí in Éirinn d'eagraíochtaí tarrthála ainmhithe, tearmainn, agus grúpaí leasa ainmhithe. Is é ár misean:",
    aboutMissionLine1: "Obair iontach na n-eagraíochtaí tarrthála ainmhithe ar fud na hÉireann a chur chun cinn",
    aboutMissionLine2: "Uchtú peataí a spreagadh in ionad iad a cheannach",
    aboutMissionLine3: "Feasacht a ardú faoi ghrúpaí leasa fiadhúlra áitiúla",
    aboutGoalLabel: "Ár sprioc:",
    aboutGoalText: "É a dhéanamh chomh héasca agus is féidir do dhaoine eagraíochtaí tarrthála ainmhithe ar fud na hÉireann a aimsiú, tacú leo, agus nascadh leo.",
    aboutWhoTitle: "Cé muid féin",
    aboutWhoP1: "Is tionscadal príobháideach é FindARescue.ie atá á stiúradh go hiomlán ag oibrithe deonacha. Ní fhaighimid aon mhaoiniú, deontas ná urraíocht. Ní dhéanaimid fógraíocht agus ní dhíolaimid aon sonraí úsáideoirí.",
    aboutWhoP2: "Chuir mé an suíomh gréasáin seo le chéile toisc go bhfuil sé gar do mo chroí agus i ndiaidh dom a bheith ag obair le go leor eagraíochtaí tarrthála ainmhithe iontacha agus ar fheiceáil dom cé chomh tiomanta agus dícheallach is atá na heagraíochtaí seo. Cé go n-oibríonn siad de lá is oíche chun cabhrú le hainmhithe, ní bhíonn dóthain tacaíochta ná acmhainní acu riamh.",
    aboutWhoP3: "Is é mo sprioc solas a chaitheamh ar na heagraíochtaí seo agus a chinntiú go bhfuil an pobal ar an eolas faoin obair iontach a dhéanann grúpaí tarrthála ainmhithe. Mar thoradh air sin, tá súil agam go n-uchtófar níos mó ainmhithe in ionad iad a cheannach, agus go mbeidh níos mó síntiús, níos mó oibrithe deonacha agus níos mó tacaíochta ann do leas ainmhithe i gcoitinne.",
    aboutWhoP4: "Nóta: Ní eagraíocht tarrthála ná carthanachta é FindARescue.ie agus ní iarrfaimid síntiúis uait go deo. Tuairiscigh aon teachtaireachtaí amhrasacha láithreach.",
    aboutPhotoCaption: "Mise agus madra altrama, Toast.",
    aboutForWhoTitle: "Cé dó a bhfuil an suíomh gréasáin seo",
    aboutForWhoIntro: "Tá an suíomh gréasáin seo úsáideach do go leor daoine, mar shampla:",
    aboutForWhoLi1: "Uchtaitheoirí peataí ionchasacha nó tithe altrama",
    aboutForWhoLi2: "Daoine atá ag iarraidh ainmhí a thabhairt suas",
    aboutForWhoLi3: "Aon duine atá tar éis teacht ar ainmhí gortaithe",
    aboutForWhoLi4: "Deontóirí agus oibrithe deonacha tarrthála ainmhithe",
    aboutForWhoLi5: "Daoine a sheasann ar son leas ainmhithe",
    aboutNotForIntro: "Go ginearálta, ní chlúdaímid aon ghníomhaíocht chorparáideach, cosúil le:",
    aboutNotForLi1: "Pórú, ceannach nó díol ainmhithe",
    aboutNotForLi2: "Siopaí peataí",
    aboutNotForLi3: "Ainmhithe seirbhíse",
    aboutNotForLi4: "Seirbhísí grúmaeireachta, oiliúna nó siúil madraí",
    aboutNotForLi5: "Srianadh lotnaidí",
    aboutContactTitle: "Déan teagmháil linn",
    aboutContactIntro: "Más eagraíocht tarrthála ainmhithe thú nach bhfuil liostaithe ar ár n-ardán fós, nó má thugann tú faoi deara aon eolas atá le nuashonrú, déan teagmháil linn le do thoil. Táimid ag leathnú ár mbunachair sonraí i gcónaí lena chinntiú go bhfanann sé mar an acmhainn is cuimsithí do tharrtháil ainmhithe in Éirinn.",
    aboutContactEmail: "Ríomhphost: info@findarescue.ie",
    aboutContactInstagram: "Instagram:",
    aboutContactFeedback: "Ba bhreá linn d'aiseolas, do mholtaí nó aon cheisteanna atá agat a chloisteáil.",
    aboutSupportTitle: "Tacaigh linn",
    aboutSupportIntro: "Reáchtálaim FindARescue.ie go hiomlán liom féin gan fógraíocht ná urraíocht ar bith. Bíonn costas beag ag baint le coinneáil an tsuímh ar líne gach bliain:",
    aboutSupportHosting: "Óstáil — €114.38 / bliain",
    aboutSupportDomain: "Fearann — €36.99 / bliain",
    aboutSupportOutro: "Dá mba rud é gur mhaith leat cuidiú le FindARescue.ie a choinneáil ag rith, chuideodh suim bheag airgid fiú. Téann gach cent ar chostais reatha — gan aon rud eile.",
    aboutTrackerLabel: "Costais reatha 2026",
    aboutTrackerGoal: "Sprioc: €150",
    aboutBmcNote: "Níl cuntas ag teastáil — táimid buíoch as aon mhéid! ☕",

    // Redesign (2026) — new UI strings
    skipToResults: "Léim chuig na torthaí",
    skipToContent: "Léim chuig an ábhar",
    heroTitle: "Aimsigh eagraíocht tarrthála ainmhithe i do cheantar",
    heroTrust: "Níl na heagraíochtaí grinnfhiosraithe ná molta againn.",
    searchClear: "Glan an cuardach",
    categoriesLabel: "Cineál ainmhí",
    resultsCount: "Eagraíochtaí: {n}",
    resultsCountOne: "Eagraíocht amháin",
    clearFilters: "Glan na scagairí",
    noResultsTitle: "Níl aon eagraíocht ag teacht le do chuardach",
    noResultsHint: "Bain triail as focal nó contae eile, nó glan na scagairí chun gach eagraíocht a fheiceáil.",
    charityBadgeLabel: "Carthanacht chláraithe",
    charityCopyHint: "Cliceáil chun cóipeáil",
    charityCopied: "Cóipeáilte",
    inactiveLabel: "Neamhghníomhach, b'fhéidir",
    cardAnimalsLabel: "Ag obair go príomha le:",
    cardLocationLabel: "Suíomh:",
    closeLabel: "Dún",
    footerTagline: "Eolaire saor in aisce d'eagraíochtaí tarrthála ainmhithe sna 32 contae, á reáchtáil ag oibrithe deonacha.",
    footerValues: "Gan fógraí · Gan urraíocht · Ní dhíoltar sonraí",
    footerExplore: "Taiscéal",
    footerContact: "Teagmháil",
    mapTitle: "Léarscáil na n-eagraíochtaí tarrthála",
    mapBrowseList: "Brabhsáil mar liosta",
    mapLoading: "Léarscáil á lódáil…",
    mapDismiss: "Dún",
    aboutBmcButton: "Ceannaigh caife dom",
    aboutRaised: "bailithe",
    aboutContributorsTitle: "Lucht cuidithe",
    aboutContributorsIntro: "Táim fíorbhuíoch de gach duine a chuidigh le FindARescue. Chuidigh na daoine deasa seo ar fad le forbairt an tsuímh agus táim thar a bheith buíoch díobh:",
    aboutDonorsTitle: "Deontóirí",
    aboutTranslatorsTitle: "Aistritheoirí",
    notFoundTitle: "Níor aimsíodh an leathanach",
    notFoundText: "Níl aon rud ag an seoladh seo. B'fhéidir go bhfuil botún cló ann, nó gur bogadh an leathanach.",

    // Screen reader labels and browser tab names
    homeLinkLabel: "Leathanach baile FindARescue.ie",
    mainMenuLabel: "Príomh-roghchlár",
    footerMenuLabel: "Buntásc",
    aboutPhotoAlt: "Grianghraf den údar agus de Toast, an madra",
    mapFrameTitle: "Léarscáil d'eagraíochtaí tarrthála ainmhithe in Éirinn",
    aboutTrackerAria: "Dul chun cinn an tiomsaithe airgid",
    aboutBmcAria: "Tacaigh le FindARescue.ie ar Buy Me a Coffee",
    pageTitleHome: "FindARescue.ie | Aimsigh eagraíochtaí tarrthála ainmhithe ar fud na hÉireann",
    pageTitleMap: "Léarscáil tarrthála ainmhithe na hÉireann | FindARescue.ie",
    pageTitleAbout: "Maidir linn | FindARescue.ie – Bunachar sonraí tarrthála ainmhithe na hÉireann",
    pageTitleNotFound: "Níor aimsíodh an leathanach | FindARescue.ie",

    // rescues.html (downloadable list of rescues)
    pageTitleList: "Liosta in-íoslódáilte d'eagraíochtaí tarrthála | FindARescue.ie",
    navList: "Liosta in-íoslódáilte d'eagraíochtaí tarrthála",
    listIntro: "Gach eagraíocht atá ar FindARescue.ie, liostaithe de réir contae ar aon leathanach amháin.",
    listBackHome: "Ar ais chuig an leathanach baile",
    listDownloadTitle: "Íoslódáil an liosta",
    listDownloadText: "Comhad JSON amháin leis na sonraí seo faoi gach eagraíocht: ainm, cur síos, suíomh, ainmhithe, naisc agus uimhir charthanais.",
    listDownloadButton: "Íoslódáil JSON",
    listUpdated: "Nuashonraithe:",
    listJump: "Léim chuig contae",
    listBack: "Gach contae",
    listSeeAlso: "Féach freisin:",
  },

};

// ==========================================================================
// Language state + DOM application
// ==========================================================================
const FAR_LANG_KEY = "far_lang";

// One-time: if the URL specifies a language, seed localStorage with it.
// Runs once at script load — does NOT re-check the URL on every getLang()
// call, so it won't fight with the toggle button afterward.
// localStorage can throw (blocked cookies, some private modes). If it does,
// the language is kept in memory for this page view instead of breaking
// the whole site.
let memoryLang = "en";
function readStoredLang() {
  try { return localStorage.getItem(FAR_LANG_KEY); } catch (e) { return memoryLang; }
}
function storeLang(lang) {
  memoryLang = lang;
  try { localStorage.setItem(FAR_LANG_KEY, lang); } catch (e) { /* in-memory only */ }
}

(function initLangFromUrl() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "ga" || urlLang === "en") storeLang(urlLang);
})();

function getLang() {
  return readStoredLang() === "ga" ? "ga" : "en";
}

function setLang(lang) {
  storeLang(lang);
  applyTranslations();
}

function toggleLang() {
  setLang(getLang() === "en" ? "ga" : "en");
}

function t(key) {
  const lang = getLang();
  return (translations[lang] && translations[lang][key]) || translations.en[key] || key;
}

function applyTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;

  // Plain text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  // Placeholders (inputs)
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });

  // aria-label attributes (icon-only buttons, groups)
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });

  // Image descriptions and title attributes
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.getAttribute("data-i18n-alt"));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.getAttribute("data-i18n-title"));
  });

  // Logo swap — elements tagged with data-src-en / data-src-ga. If the Irish
  // file is missing (not uploaded yet), fall back to the English one.
  document.querySelectorAll("[data-src-en]").forEach((img) => {
    const gaSrc = img.getAttribute("data-src-ga");
    const enSrc = img.getAttribute("data-src-en");
    img.onerror = () => { img.onerror = null; img.src = enSrc; };
    img.src = lang === "ga" && gaSrc ? gaSrc : enSrc;
  });

  // Toggle switch — updates the sliding thumb, the "English"/"Gaeilge" label,
  // and accessibility state (role="switch" aria-checked)
  document.querySelectorAll(".lang-switch").forEach((btn) => {
    const label = btn.querySelector(".lang-switch-label");
    if (label) label.textContent = lang === "ga" ? "Gaeilge" : "English";
    btn.setAttribute("aria-checked", lang === "ga" ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      lang === "en" ? t("langToggleAriaEn") : t("langToggleAriaGa")
    );
    btn.classList.toggle("is-ga", lang === "ga");
  });

  // Re-render the directory's dynamic parts if this page has them
  // (index.html only — defined in app.js).
  if (typeof renderCategoryFilter === "function") renderCategoryFilter();
  if (typeof renderLocationFilter === "function") renderLocationFilter();
  if (typeof renderResources === "function") renderResources();
}

document.addEventListener("DOMContentLoaded", applyTranslations);