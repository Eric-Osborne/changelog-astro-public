/* The arrival config of this home's record, read by arrival.js (kit v1.5.2). Served by the record itself
   (https://eric-osborne.github.io/changelog-astro-public/arrival/).

   Set up by a friend, Christopher (drasticstatic on GitHub), beside Eric Osborne's own site. It was set up before he was asked. One word from him changes it, hands it over or closes it. Nothing here speaks for Eric Osborne, for any church or for any publisher.
   Turned off on purpose: giving and the pledge, a donate page, Gravatar, any analytics, the pointer trail. English only.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://eric-osborne.github.io";
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/Eric-Osborne";
  var OWN = "https://ericsosborne.com/";
  var READING = ROOT + "/reading-room-public/";
  // Indigo, eight steps of it: the guide's progress mark.
  var INDIGO = ["#171642", "#322a94", "#4444b0", "#6a6ad0", "#8a8ee6", "#a9b0f7", "#c0c5fa", "#d5d9fd"];

  // Christopher's GitHub profile picture, small, written out here for the kit's small lists (PROVENANCE.md).
  var CHRISTOPHER =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><image width="72" height="72" href="data:image/jpeg;base64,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"/></svg>';

  // Christopher gets his own picture. Everyone else has the open book. No initials are guessed from a name.
  function doorAvatar(initials, c1, c2, name) {
    if (name === "Christopher") return CHRISTOPHER;
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#171642"/>' +
      '<g fill="none" stroke="#a9b0f7" stroke-width="2" stroke-linecap="round"><path d="M4.2 6.0H13.4M2.9 10.0H13.4M7.9 14.0H13.4M3.2 18.0H13.4M5.0 22.0H13.4M9.2 26.0H13.4"/><path d="M18.6 6.0H27.8M18.6 10.0H29.1M18.6 14.0H24.1M18.6 18.0H28.8M18.6 22.0H27.0M18.6 26.0H22.8" stroke-dasharray="0.1 4.2"/><path d="M16 2.8V29.2" stroke-width="1.0"/></g></svg>'
    );
  }

  // What these pages keep is kept under their own name. The front page keeps nothing of a visitor's; if the browser
  // sends the Global Privacy Control signal, what these pages kept is cleared at the start of each visit.
  var KEY = "Eric-Osborne-record";
  try {
    if (navigator.globalPrivacyControl === true) {
      for (var j = localStorage.length - 1; j >= 0; j--) {
        var k = localStorage.key(j);
        if (k && k.indexOf(KEY) === 0) localStorage.removeItem(k);
      }
    }
  } catch (x) {}
  window.ARRIVAL = {
    org: {
      short: "Unofficial",
      name: "The record",
      motto: "What was done to this home on GitHub, in plain words.",
      about:
        "A friend, Christopher (drasticstatic on GitHub), set up this home on GitHub beside Eric Osborne's own site, <a href=\"https://ericsosborne.com/\">ericsosborne.com</a>. It was set up before he was asked. One word from him changes it, hands it over or closes it. Nothing here speaks for Eric Osborne, for any church or for any publisher.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "Eric-Osborne.github.io",
        href: ROOT + "/",
        text: "A door to ericsosborne.com, and a friend's index of what he has published.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Set up for Eric Osborne by a friend, Christopher (drasticstatic on GitHub), before he was asked. One word from him changes it, hands it over or closes it. Nothing here speaks for Eric Osborne, for any church or for any publisher.",
    },
    storage: { key: KEY },
    modes: [
      { id: "night", name: "Night", note: "Deep indigo. The first scheme for everyone.", swatch: ["#0d0c26", "#a9b0f7"], dark: true },
      { id: "day", name: "Day", note: "Pale indigo, for a bright room.", swatch: ["#f9f9fe", "#322a94"], calm: true },
    ],
    defaultMode: "night",
    reading: { light: "day" },
    news: { sources: [LOG + "/latest.json"] },
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement, and a new entry is marked with a brief glow." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",
    cursor: false,
    wedges: INDIGO,
    avatar: { shape: "square", roleDomains: [], svg: doorAvatar },
    essentials: { donate: false },
    give: { enabled: false },
    nav: {
      label: "This home",
      fold: 1100,
      items: [
        { id: "portal", label: "Front page", icon: "house-line", href: ROOT + "/", priority: 1, note: "A door to ericsosborne.com" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        { id: "own", label: "Eric Osborne's own site", icon: "arrow-square-out", href: OWN, priority: 3, note: "ericsosborne.com" },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What waits on Eric Osborne's word" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: only what an owner lists" },
            { id: "github", label: "GitHub", icon: "github-logo", href: GH, note: "This home's repositories" },
          ],
        },
      ],
    },
    footer: {
      label: "All the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "The place to go", icon: "arrow-square-out", items: ["own"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "reading", "github", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#", open: "guide" }] },
      ],
      note: "Set up for Eric Osborne by a friend, Christopher (drasticstatic on GitHub), before he was asked. One word from him changes it, hands it over or closes it. Nothing here speaks for Eric Osborne, for any church or for any publisher. Code MIT, words CC BY-SA 4.0. Eric Osborne's name and words are covered by neither license.",
    },
    contact: {
      title: "Where to go",
      intro: "No email address or number is copied onto these pages.",
      intercept: false,
      paths: [
        { kind: "page", label: "Eric Osborne's own site", icon: "arrow-square-out", href: OWN, action: "Open ericsosborne.com" },
        { kind: "github", label: "This home on GitHub", href: GH, action: "Open the organization page", note: "Looked after by a friend, Christopher." },
      ],
    },
    dock: { scroll: true },
    record: {
      intro: "The record has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. The <strong>map</strong> shows every place at once.",
      changelog: {
        name: "The changelog",
        text: "Every change to this home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of this home, in plain words, linked to the change itself.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },
    sites: {
      portal: { name: "Eric-Osborne.github.io", what: "A door to ericsosborne.com, and a friend's index of what he has published." },
      astrolog: { name: "The record", what: "What was done to this home on GitHub since it was set up: what changed, when, and why." },
    },
    guide: {
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: { text: "These pages wear indigo, by night or by day. Choose either; the choice is kept on this device only." },
      motion: { text: "Choose how much moves, how large the text is, and whether you'd like more contrast for reading." },
      people: {
        text: "Every entry says who did the work: so far that is Christopher W (drasticstatic on GitHub), a friend, with Alfred (Claude Code), an AI helper.",
        fine: "No email is used here, and nothing is asked of another site. Christopher's tile is his GitHub profile picture, kept with these pages.",
      },
    },
    guideFinale: "You've seen every part. Come in.",
    words: {
      enter: "Come in",
      light: "Scheme",
      drawer: "Scheme & motion",
      lightTitle: "Pick a scheme",
      contact: "Contact",
      nothing: "Nothing matches yet. Try a month, a room, or the word scheme.",
      readingNote: "One tap for the calmest page: Day, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the way to ericsosborne.com.",
    },
    search: {
      sources: [{ url: LOG + "/search.json" }],
      items: [
        { t: "ericsosborne.com", k: "the place to go", i: "arrow-square-out", h: OWN, pin: true, x: "eric osborne book website home" },
        { t: "The front page", k: "this home", i: "house-line", h: ROOT + "/", pin: true, x: "home front page github door" },
        { t: "This home on GitHub", k: "GitHub", i: "github-logo", h: GH, x: "organisation organization profile repositories code" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "The brand shelf", k: "GitHub", i: "image", h: GH + "/brand-assets", x: "brand mark logo colours provenance" },
        { t: "How the front page is built", k: "GitHub", i: "code", h: GH + "/Eric-Osborne.github.io", x: "source code website repository" },
      ],
    },
  };
})();
