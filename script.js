/* ==========================================================================
   Hassan Hamid — script.js
   1. Translations (BM default, EN optional)
   2. Language toggle + localStorage preference ("hh-language")
   3. Mobile menu
   4. Reveal-on-scroll + footer year

   To translate an element: add data-i18n="key" in index.html and add
   the same key to BOTH `ms` and `en` below. Values may contain simple HTML
   (<br>, <em>). For image alt text use data-i18n-alt="key".
   ========================================================================== */

const translations = {
  ms: {
    storeAll: "Lihat &amp; beli produk",
    storeCtaNote: "E-book, lagu &amp; wallpaper, dengan harga dan cara dapatkan",
    labelVideo: "VIDEO PENGENALAN",
    videoTitle: "Satu idea, pelbagai karya.",
    videoFallback: "Muat turun video",
    skipLink: "Langkau ke kandungan",
    navJourney: "Journey", navWorks: "Works", navReflections: "Reflections", navGallery: "Gallery", navStore: "Store", navContact: "Contact",
    heroEyebrow: "A LIFELONG LEARNER &amp; INDEPENDENT CREATOR",
    heroTitle: "Creating with AI.<br>Learning through life.<br><em>Leaving something meaningful.</em>",
    heroLead: "Daripada pengalaman kepada idea. Daripada idea kepada karya. Daripada karya kepada sesuatu yang bermanfaat.",
    exploreWorks: "Explore My Works", myJourney: "My Journey", portraitCaption: "Ideas • Learning • Creation",

    labelStory: "THE STORY", storyTitle: "A life of learning.<br>A new chapter of creating.",
    storyText: "Setelah bertahun-tahun dalam kejuruteraan dan perundingan, saya memasuki satu fasa baharu dalam hidup — meneroka teknologi Artificial Intelligence dan menggunakannya untuk menulis, menghasilkan muzik, membina bahan pendidikan, mencipta ilustrasi dan mengembangkan idea menjadi karya.",
    storyNote: "AI bagi saya ialah alat. Idea, pengalaman dan mesej tetap bermula daripada manusia.",

    labelJourney: "THE JOURNEY", journeyTitle: "A journey across disciplines.",
    journeyIntro: "Daripada engineering kepada penulisan, muzik, pendidikan, AI dan karya visual.",
    t2Year: "16 YEARS", t2Title: "Jurutera Awam",
    t2Desc: "Jabatan Parit dan Taliair, kini dikenali sebagai Jabatan Pengairan dan Saliran (JPS)",
    t3Year: "NEXT", t3Title: "Jurutera Perunding", consultingDesc: "Meneruskan kerjaya dalam sektor swasta.",
    t4Desc: "Universiti Sains Malaysia, Pulau Pinang — Pembangunan Islam",
    t5Year: "TODAY",

    labelProcess: "THE CREATIVE PROCESS", processTitle: "From an idea to something people can experience.",
    processIntro: "Satu idea boleh berkembang menjadi pelbagai bentuk.",

    labelWorks: "KARYA &amp; PROJEK", worksTitle: "Many forms. One purpose.",
    worksIntro: "Perjalanan kreatif ini merangkumi penulisan, muzik, pendidikan, kandungan Islamik, ilustrasi, video dan produk.",
    w1: "Penulisan &amp; E-book",
    w2: "Nasyid &amp; Muzik Islamik", w2p: "Reflections of Iman · Lagu · Lirik · Video berserta lirik",
    w3: "Al-Quran, Surah &amp; Pengajaran", w3p: "Kajian ringkas, pengajaran, lirik, nasyid, voice-over, video dan bahan visual.",
    w4: "Lagu Pendidikan",
    w5: "Mnemonik Islamik", w5p: "HAWAU · CENCALOK · Ilustrasi dan bahan peringatan",
    w6: "Motivasi &amp; Peringatan", w6p: "Wallpaper · Poster · Magnet · Mousepad · T-shirt · Mug · Cenderamata",
    w7: "Ilustrasi Digital", w7p: "Islamik · Motivasi · Kehidupan · Pendidikan · Humor · Melaka",
    w8: "Wallpaper Telefon", w8p: "Kata-kata peringatan, mnemonik, motivasi, ilustrasi dan tema pendidikan/Melaka.",
    w9: "Produk Cenderamata",
    w10: "Cenderamata Melaka", w10p: "Humor · permainan bahasa · identiti tempatan",
    w11: "Manglish &amp; Humor", w11p: "Ungkapan harian Malaysia untuk produk kecil dan cenderamata",
    w12: "Video &amp; Kandungan Digital", w12p: "Artikel · Lirik · Lagu · Voice-over · Video · Ilustrasi · Wallpaper",
    w13: "AI sebagai Alat Penghasilan",
    w14: "Daripada Idea kepada Produk", w14p: "Idea → tulisan → lagu → video → ilustrasi → wallpaper → produk",
    w15: "Misi di Hujung Usia", w15p: "Menggunakan masa, pengalaman dan teknologi untuk menghasilkan sesuatu yang bermanfaat.",
    viewProject: "Lihat projek",
    viewProduct: "Lihat produk",
    storeInside: "Apa ada di dalam? Klik mana-mana produk.",
    ctAsk: "Nak tanya pasal apa? Klik untuk terus WhatsApp.", ctEbook: "E-book", ctSongs: "Nasyid & lagu", ctWall: "Wallpaper", ctHawau: "Mnemonik HAWAU", ctGifts: "Cenderamata", ctIdea: "Idea atau projek",
    kAll: "Semua",
    rfPause: "Berhenti seketika", rfListen: "Dengar", rfRead: "Baca", rfReflect: "Renungkan", rfSurah: "Kajian surah", rfTheme: "Tema & pengajaran", rfLyrics: "Lirik", rfNasyid: "Nasyid", rfVoice: "Voice-over", rfVisual: "Video & visual",

    labelReflection: "REFLECTIONS",
    reflectionTitle: "Creating supporting content that invites people to pause, listen, read and reflect.",
    reflectionText: "Antara projek yang ingin dikembangkan ialah kajian terhadap surah-surah Al-Quran, mengenal pasti tema dan pengajaran utama, kemudian mengolahnya menjadi lirik, nasyid, voice-over, video dan bahan visual.",
    reflectionNotice: "Kandungan ini bukan untuk menggantikan pembelajaran Al-Quran atau tafsir. Ia adalah bahan sokongan untuk membantu seseorang berhenti seketika, membaca, mendengar dan merenungkan mesej yang disampaikan. Sebarang kandungan berkaitan Al-Quran wajar dirujuk dan diteliti daripada sumber yang boleh dipercayai.",

    labelGallery: "THE GALLERY", galleryTitle: "A growing visual archive.",
    galleryIntro: "Koleksi ilustrasi akan dikembangkan di sini mengikut tema dan projek.",
    portraitLabel: "POTRET",
    altHero: "Hassan Hamid duduk di meja dalam studio kreatif sambil memegang stylus, dikelilingi buku, komputer riba dan karya seni berbingkai",
    altStudy: "Hassan Hamid di meja kayu dalam bilik bacaan klasik, dengan buku, lampu meja dan khat Islam di belakangnya",
    altPortrait: "Hassan Hamid berdiri di bilik bacaan dengan rak buku dan glob, memakai songkok dan jaket bercorak batik",

    labelStore: "THE STORE", storeTitle: "A message can live on paper, on a screen — or in your hands.",
    storeText: "Karya digital boleh dikembangkan menjadi wallpaper, magnet, mousepad, keychain, sticker, mug, T-shirt, poster dan cenderamata.",

    legacyTitle: "Berubahnya zaman tidak bermakna kita berhenti belajar.",
    legacyText: "Usia bukan penghalang untuk meneroka sesuatu yang baharu. Pengalaman yang telah dilalui boleh digabungkan dengan teknologi baharu untuk menghasilkan sesuatu yang bermanfaat.",
    legacyQuote: "“Selagi masih mempunyai idea, selagi masih mampu belajar dan menghasilkan sesuatu, saya ingin terus berkarya.”",

    labelContact: "CONTACT", contactTitle: "Have an idea worth exploring?",
    contactText: "Website ini dibina sebagai ruang untuk karya, projek, refleksi dan produk Hassan Hamid.",
    footerText: "Ideas · Creativity · Purpose",

    /* Karya page */
    kLabel: "KARYA &amp; PRODUK",
    kTitle: "Koleksi karya Hassan Hamid.",
    kIntro: "Klik pada mana-mana pautan untuk melihat atau mendapatkan produk.",
    kCatBook: "E-Book &amp; Penulisan",
    kCatNasyid: "Nasyid &amp; Muzik Islamik",
    kCatEdu: "Lagu Pendidikan",
    kCatMnemonic: "Mnemonik Islamik",
    kCatWallpaper: "Wallpaper Telefon",
    kRamblingDesc: "25 cerita pendek dalam bahasa Inggeris.",
    kGrandDesc: "Sebuah karya berkaitan kasih sayang, keluarga dan hubungan antara generasi.",
    kImanDesc: "Koleksi 17 nasyid dalam bahasa Melayu dan bahasa Inggeris.",
    kImanContents: "Lagu MP3",
    kAdminFee: "+ RM1 caj admin",
    kJadualDesc: "Lagu pembelajaran untuk membantu pelajar mengingati unsur-unsur dalam Jadual Berkala.",
    kJadualContents: "Lagu MP3 · Video berserta lirik · Lirik PDF · Kuiz · Crossword puzzle · Panduan guru dan ibu bapa",
    kTensesDesc: "Lagu pembelajaran Bahasa Inggeris untuk pelajar Form 1 dan Form 2.",
    kTensesContents: "Lagu MP3 · Lirik PDF · Latihan · Jawapan · Panduan guru dan ibu bapa",
    kWallDesc: "Mnemonik Islamik, kata-kata peringatan, motivasi, ilustrasi dan pendidikan.",
    kWallContents: "8 digital wallpaper",
    kHelpTitle: "Hubungi Saya",
    kHelpText: "Jika anda berminat untuk mendapatkan produk, membuat tempahan pukal, menjadi pengedar atau berbincang mengenai projek khas, sila hubungi saya.",
    kGet: "Dapatkan",
    kEmailMe: "Email Saya"
  },

  en: {
    storeAll: "View &amp; buy products",
    storeCtaNote: "E-books, songs &amp; wallpapers, with prices and how to get them",
    labelVideo: "INTRODUCTION VIDEO",
    videoTitle: "One idea, many works.",
    videoFallback: "Download the video",
    skipLink: "Skip to content",
    navJourney: "Journey", navWorks: "Works", navReflections: "Reflections", navGallery: "Gallery", navStore: "Store", navContact: "Contact",
    heroEyebrow: "A LIFELONG LEARNER &amp; INDEPENDENT CREATOR",
    heroTitle: "Creating with AI.<br>Learning through life.<br><em>Leaving something meaningful.</em>",
    heroLead: "From experience to ideas. From ideas to creation. From creation to something meaningful.",
    exploreWorks: "Explore My Works", myJourney: "My Journey", portraitCaption: "Ideas • Learning • Creation",

    labelStory: "THE STORY", storyTitle: "A life of learning.<br>A new chapter of creating.",
    storyText: "After years in engineering and consulting, I entered a new chapter of life — exploring Artificial Intelligence and using it to write, create music, develop educational material, create illustrations and turn ideas into works.",
    storyNote: "For me, AI is a tool. The ideas, experience and message still begin with the human.",

    labelJourney: "THE JOURNEY", journeyTitle: "A journey across disciplines.",
    journeyIntro: "From engineering to writing, music, education, AI and visual creation.",
    t2Year: "16 YEARS", t2Title: "Civil Engineer",
    t2Desc: "Jabatan Parit dan Taliair (Drainage and Irrigation Department), now the Department of Irrigation and Drainage (JPS)",
    t3Year: "NEXT", t3Title: "Consulting Engineer", consultingDesc: "Continuing a career in the private sector.",
    t4Desc: "Universiti Sains Malaysia, Penang — Islamic Development",
    t5Year: "TODAY",

    labelProcess: "THE CREATIVE PROCESS", processTitle: "From an idea to something people can experience.",
    processIntro: "One idea can take many forms.",

    labelWorks: "WORKS &amp; PROJECTS", worksTitle: "Many forms. One purpose.",
    worksIntro: "A creative journey across writing, music, education, Islamic content, illustration, video and products.",
    w1: "Writing &amp; E-books",
    w2: "Nasheed &amp; Islamic Music", w2p: "Reflections of Iman · Songs · Lyrics · Lyric videos",
    w3: "Quran, Surahs &amp; Reflections", w3p: "Short studies, lessons, lyrics, nasheed, voice-over, video and visual material.",
    w4: "Educational Songs",
    w5: "Islamic Mnemonics", w5p: "HAWAU · CENCALOK · Illustrations and reminder material",
    w6: "Motivation &amp; Reminders", w6p: "Wallpapers · Posters · Magnets · Mousepads · T-shirts · Mugs · Souvenirs",
    w7: "Digital Illustration", w7p: "Islamic · Motivation · Life · Education · Humour · Melaka",
    w8: "Phone Wallpapers", w8p: "Reminders, mnemonics, motivation, illustrations and education/Melaka themes.",
    w9: "Souvenir Products",
    w10: "Melaka Souvenirs", w10p: "Humour · wordplay · local identity",
    w11: "Manglish &amp; Humour", w11p: "Everyday Malaysian expressions for small products and souvenirs",
    w12: "Video &amp; Digital Content", w12p: "Articles · Lyrics · Songs · Voice-over · Video · Illustration · Wallpapers",
    w13: "AI as a Creative Tool",
    w14: "From Idea to Product", w14p: "Idea → writing → song → video → illustration → wallpaper → product",
    w15: "A Later-Life Mission", w15p: "Using time, experience and technology to create something meaningful.",
    viewProject: "View project",
    viewProduct: "View products",
    storeInside: "What's inside? Tap any product.",
    ctAsk: "What would you like to ask about? Tap to WhatsApp.", ctEbook: "E-books", ctSongs: "Nasyid & songs", ctWall: "Wallpapers", ctHawau: "HAWAU mnemonic", ctGifts: "Souvenirs", ctIdea: "An idea or project",
    kAll: "All",
    rfPause: "Pause", rfListen: "Listen", rfRead: "Read", rfReflect: "Reflect", rfSurah: "Surah study", rfTheme: "Theme & lesson", rfLyrics: "Lyrics", rfNasyid: "Nasyid", rfVoice: "Voice-over", rfVisual: "Video & visuals",

    labelReflection: "REFLECTIONS",
    reflectionTitle: "Creating supporting content that invites people to pause, listen, read and reflect.",
    reflectionText: "One area I want to develop further is the study of Quranic surahs — identifying themes and key lessons, then transforming them into lyrics, nasheed, voice-over, video and visual material.",
    reflectionNotice: "This content is not intended to replace Quranic learning or tafsir. It is supporting material designed to help someone pause, read, listen and reflect on the message. Any Quran-related content should be checked carefully against reliable sources.",

    labelGallery: "THE GALLERY", galleryTitle: "A growing visual archive.",
    galleryIntro: "The illustration collection will grow here, organised by theme and project.",
    portraitLabel: "PORTRAIT",
    altHero: "Hassan Hamid seated at his desk in a creative studio, holding a stylus, surrounded by books, a laptop and framed artwork",
    altStudy: "Hassan Hamid at a wooden desk in a classic study, with books, a desk lamp and Islamic calligraphy behind him",
    altPortrait: "Hassan Hamid standing in a study with bookshelves and a globe, wearing a songkok and a batik-trimmed jacket",

    labelStore: "THE STORE", storeTitle: "A message can live on paper, on a screen — or in your hands.",
    storeText: "Digital works can become wallpapers, magnets, mousepads, keychains, stickers, mugs, T-shirts, posters and souvenirs.",

    legacyTitle: "A changing world does not mean we stop learning.",
    legacyText: "Age is not a barrier to exploring something new. Experience can be combined with new technology to create something useful and meaningful.",
    legacyQuote: "“As long as I have ideas, as long as I can keep learning and creating, I want to keep making.”",

    labelContact: "CONTACT", contactTitle: "Have an idea worth exploring?",
    contactText: "This website is a space for Hassan Hamid’s works, projects, reflections and products.",
    footerText: "Ideas · Creativity · Purpose",

    /* Karya page */
    kLabel: "WORKS &amp; PRODUCTS",
    kTitle: "The works of Hassan Hamid.",
    kIntro: "Click any link to view or get a product.",
    kCatBook: "E-Books &amp; Writing",
    kCatNasyid: "Nasheed &amp; Islamic Music",
    kCatEdu: "Educational Songs",
    kCatMnemonic: "Islamic Mnemonics",
    kCatWallpaper: "Phone Wallpapers",
    kRamblingDesc: "25 short stories in English.",
    kGrandDesc: "A work about love, family and the bond between generations.",
    kImanDesc: "A collection of 17 nasheeds in Malay and English.",
    kImanContents: "MP3 songs",
    kAdminFee: "+ RM1 admin fee",
    kJadualDesc: "A learning song to help students remember the elements of the Periodic Table.",
    kJadualContents: "MP3 song · Lyric video · Lyrics PDF · Quiz · Crossword puzzle · Teacher and parent guide",
    kTensesDesc: "An English learning song for Form 1 and Form 2 students.",
    kTensesContents: "MP3 song · Lyrics PDF · Exercises · Answers · Teacher and parent guide",
    kWallDesc: "Islamic mnemonics, reminders, motivation, illustration and education.",
    kWallContents: "8 digital wallpapers",
    kHelpTitle: "Contact Me",
    kHelpText: "If you would like to get a product, place a bulk order, become a reseller or discuss a special project, please get in touch.",
    kGet: "Get it",
    kEmailMe: "Email Me"
  }
};

/* Labels for the header controls (not part of page copy). */
const ui = {
  ms: { menuOpen: "Buka menu", menuClose: "Tutup menu", zoom: "Besarkan gambar", close: "Tutup",
        introLabel: "Video pengenalan", introSoundOn: "Buka bunyi", introSoundOff: "Tutup bunyi", introSkip: "Langkau", introPlay: "Main video",
        introEnter: "Masuk", introGateNote: "Video pengenalan, dengan bunyi" },
  en: { menuOpen: "Open menu", menuClose: "Close menu", zoom: "Enlarge picture", close: "Close",
        introLabel: "Introduction video", introSoundOn: "Sound on", introSoundOff: "Sound off", introSkip: "Skip", introPlay: "Play video",
        introEnter: "Enter", introGateNote: "Introduction video, with sound" }
};

const STORAGE_KEY = "hh-language";
const DEFAULT_LANG = "ms";

function readStoredLang() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return translations[value] ? value : DEFAULT_LANG;
  } catch (e) {
    return DEFAULT_LANG;
  }
}

function storeLang(value) {
  try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage unavailable: ignore */ }
}

let lang = readStoredLang();

document.addEventListener("DOMContentLoaded", () => {
  const langButtons = document.querySelectorAll(".lang-opt");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("site-nav");

  /* Filled from data/products.json further down */
  let products = [];
  let showProducts = () => {};

  /* ---------- Language ---------- */
  function applyLanguage() {
    const dict = translations[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const value = dict[el.dataset.i18nAlt];
      if (value !== undefined) el.alt = value;
    });

    langButtons.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
    updateMenuLabel();
    updateViewerLabels();
    updateIntroLabels();
    showProducts();
    storeLang(lang);
  }

  langButtons.forEach(btn => btn.addEventListener("click", () => {
    if (btn.dataset.lang === lang) return;
    lang = btn.dataset.lang;
    applyLanguage();
  }));

  /* ---------- Menu follows the section being read ---------- */
  const spy = Array.from(nav.querySelectorAll('a[href^="#"]'))
    .map(link => ({ link, section: document.getElementById(link.getAttribute("href").slice(1)) }))
    .filter(item => item.section);
  let spyQueued = false;

  function markCurrent() {
    spyQueued = false;
    const line = window.innerHeight * .4;
    let current = null;
    spy.forEach(item => { if (item.section.getBoundingClientRect().top <= line) current = item; });
    // The last section is short: count it once the page is at the bottom.
    if (spy.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = spy[spy.length - 1];
    spy.forEach(item => {
      if (item === current) item.link.setAttribute("aria-current", "true");
      else item.link.removeAttribute("aria-current");
    });
  }

  function queueSpy() {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(markCurrent);
  }

  window.addEventListener("scroll", queueSpy, { passive: true });
  window.addEventListener("resize", queueSpy);
  markCurrent();

  /* ---------- Mobile menu ---------- */
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  function isMenuOpen() { return menuToggle.getAttribute("aria-expanded") === "true"; }

  function updateMenuLabel() {
    menuToggle.setAttribute("aria-label", isMenuOpen() ? ui[lang].menuClose : ui[lang].menuOpen);
  }

  function setMenu(open, returnFocus) {
    menuToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    updateMenuLabel();
    syncNavVisibility();
    if (open) {
      const first = nav.querySelector("a");
      if (first) first.focus();
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  // Hide the off-screen menu from assistive tech on small screens while closed.
  function syncNavVisibility() {
    if (mobileQuery.matches) {
      nav.toggleAttribute("inert", !isMenuOpen());
    } else {
      nav.removeAttribute("inert");
      if (isMenuOpen()) setMenu(false);
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!isMenuOpen(), true);
  });

  nav.addEventListener("click", e => {
    if (e.target.closest("a") && isMenuOpen()) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isMenuOpen()) {
      setMenu(false, true);
    }
  });

  if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", syncNavVisibility);
  else mobileQuery.addListener(syncNavVisibility);
  syncNavVisibility();

  /* ---------- Image viewer (gallery) ---------- */
  const zoomButtons = [];
  let lightbox, lightboxImg, lightboxClose;

  if (typeof HTMLDialogElement === "function") {
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightboxClose = document.createElement("button");
    lightboxClose.type = "button";
    lightboxImg = document.createElement("img");
    lightbox.append(lightboxClose, lightboxImg);
    document.body.appendChild(lightbox);
    // Any click closes: the close button, the picture or the backdrop.
    const unlock = () => document.body.classList.remove("menu-open");
    lightbox.addEventListener("click", () => { lightbox.close(); unlock(); });
    lightbox.addEventListener("close", unlock); // Esc key

    document.querySelectorAll("#gallery figure").forEach(figure => {
      const img = figure.querySelector("img");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "zoom-button";
      button.addEventListener("click", () => {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        document.body.classList.add("menu-open"); // stops the page scrolling behind
        lightbox.showModal();
      });
      figure.appendChild(button);
      zoomButtons.push({ button, img });
    });
  }

  function updateViewerLabels() {
    zoomButtons.forEach(({ button, img }) => button.setAttribute("aria-label", ui[lang].zoom + ": " + img.alt));
    if (lightboxClose) lightboxClose.textContent = ui[lang].close;
  }

  /* ---------- Opening intro ----------
     Shows every time the home page opens.
     It opens on an entry screen: browsers block video sound until the
     visitor presses something, so one press on "Masuk" starts the video
     with sound. The visitor can also skip. Reduced-motion users skip it. */
  const intro = document.getElementById("intro");
  const introVideo = document.getElementById("introVideo");
  const introSound = document.getElementById("introSound");
  const introSkip = document.getElementById("introSkip");
  const introPlay = document.getElementById("introPlay");
  const introBar = document.getElementById("introBar");
  const introEnter = document.getElementById("introEnter");

  function updateIntroLabels() {
    if (!intro) return;
    intro.setAttribute("aria-label", ui[lang].introLabel);
    introSound.textContent = introVideo.muted ? ui[lang].introSoundOn : ui[lang].introSoundOff;
    introSkip.textContent = ui[lang].introSkip;
    introPlay.textContent = ui[lang].introPlay;
    document.getElementById("introEnterText").textContent = ui[lang].introEnter;
    document.getElementById("introGateNote").textContent = ui[lang].introGateNote;
  }

  function closeIntro() {
    if (!intro || intro.classList.contains("is-done")) return;
    introVideo.pause();
    intro.classList.add("is-done");
    document.body.classList.remove("intro-on");
  }

  function playIntroVideo() {
    introPlay.hidden = true;
    introVideo.currentTime = 0;
    const playing = introVideo.play();
    if (playing && playing.catch) playing.catch(() => { introPlay.hidden = false; });
  }

  function startIntro() {
    if (!intro) return;
    intro.classList.remove("is-done");
    document.body.classList.add("intro-on");
    introBar.style.width = "0";
    intro.dataset.stage = "gate";
    introVideo.preload = "auto";
    introEnter.focus();
  }

  function enterIntro() {
    intro.dataset.stage = "play";
    introVideo.muted = false;
    updateIntroLabels();
    playIntroVideo();
  }

  if (intro) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    introVideo.addEventListener("timeupdate", () => {
      if (introVideo.duration) introBar.style.width = introVideo.currentTime / introVideo.duration * 100 + "%";
    });
    introVideo.addEventListener("ended", closeIntro);
    introSound.addEventListener("click", () => {
      introVideo.muted = !introVideo.muted;
      if (introVideo.paused) playIntroVideo();
      updateIntroLabels();
    });
    introSkip.addEventListener("click", closeIntro);
    introPlay.addEventListener("click", playIntroVideo);
    introEnter.addEventListener("click", enterIntro);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeIntro(); });
    /* Phones held upright get the tall version of the intro video, so it fills the screen */
    if (window.matchMedia("(max-aspect-ratio: 4/5)").matches && introVideo.dataset.portraitSrc) {
      introVideo.querySelector("source").src = introVideo.dataset.portraitSrc;
      introVideo.poster = introVideo.dataset.portraitPoster;
      introVideo.load();
    }
    if (reduceMotion) {
      intro.classList.add("is-done");
      intro.style.display = "none"; /* hide at once, no fade */
      introVideo.preload = "none";
    } else {
      startIntro();
    }
  }

  /* ---------- Intro video section: plays muted while in view ----------
     Starts when half of the video is on screen and pauses when it leaves.
     Once the visitor uses the controls (pause, sound), they are in charge. */
  const sectionVideo = document.getElementById("sectionVideo");
  if (sectionVideo && "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let userControlled = false;
    let autoAction = false;
    const autoRun = fn => { autoAction = true; fn(); setTimeout(() => { autoAction = false; }, 300); };
    ["pause", "play", "volumechange"].forEach(type => sectionVideo.addEventListener(type, () => {
      if (!autoAction) userControlled = true;
    }));
    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!userControlled && sectionVideo.paused) autoRun(() => {
            sectionVideo.preload = "auto";
            const p = sectionVideo.play();
            if (p && p.catch) p.catch(() => {});
          });
        } else if (!sectionVideo.paused) {
          autoRun(() => sectionVideo.pause());
        }
      });
    }, { threshold: .5 });
    videoObserver.observe(sectionVideo);
  }

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Journey: fill the line and light up the milestone being read ---------- */
  const timeline = document.querySelector(".timeline");
  if (timeline) {
    const items = Array.from(timeline.querySelectorAll(".timeline-item"));
    let queued = false;
    const paint = () => {
      queued = false;
      const line = window.innerHeight * .6;
      const box = timeline.getBoundingClientRect();
      timeline.style.setProperty("--progress", Math.min(1, Math.max(0, (line - box.top) / box.height)));
      let active = null;
      if (box.bottom > 0) items.forEach(item => { if (item.getBoundingClientRect().top <= line) active = item; });
      items.forEach(item => item.classList.toggle("active", item === active));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paint();
  }

  /* ---------- Product page: category filter ---------- */
  const filters = document.querySelectorAll(".shop-filters button");
  filters.forEach(button => button.addEventListener("click", () => {
    const wanted = button.dataset.filter;
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll(".shop .product-card, .rf-acts li, .rf-flow li").forEach(card => {
      card.hidden = wanted !== "kAll" && card.dataset.cat !== wanted;
      card.classList.add("visible");
    });
  }));

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll(".work-card, .timeline-item, .journey-photo, .ct, .ct-chips li, .shop .product-card").forEach((el, i) => {
    el.classList.add("stagger");
    el.style.transitionDelay = (i % 3) * 90 + "ms, " + (i % 3) * 90 + "ms, 0s";
  });
  const revealEls = document.querySelectorAll(".reveal, .stagger");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  /* ---------- Products: read from data/products.json (edited in Pages CMS) ---------- */
  const productGrid = document.getElementById("product-grid");
  const peekList = document.getElementById("peek-list");

  if (productGrid || peekList) {
    const catKeys = ["kCatBook", "kCatNasyid", "kCatEdu", "kCatMnemonic", "kCatWallpaper"];
    const text = value => String(value || "").trim();
    // Only web and email links are allowed
    const safeLink = value => /^(https?:|mailto:)/i.test(text(value)) ? text(value) : "";
    const slug = value => text(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    // textContent only: typed text is never read as HTML
    const make = (tag, className, content) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (content) el.textContent = content;
      return el;
    };
    const picture = (box, source) => {
      const path = text(source).replace(/^\//, "");
      box.style.setProperty(box.classList.contains("cover") ? "--cover" : "--img", 'url("' + encodeURI(path) + '")');
      const img = make("img");
      img.src = encodeURI(path);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      box.appendChild(img);
    };
    const button = (className, label, href) => {
      const a = make("a", "btn " + className, label);
      a.href = href;
      if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      return a;
    };
    let jumped = false;

    showProducts = () => {
      if (!products.length) return;
      const dict = translations[lang];
      const plain = key => String(dict[key] || "").replace(/&amp;/g, "&");
      const pick = (p, field) => text(p[field + (lang === "en" ? "_en" : "_bm")]) || text(p[field + "_bm"]);

      if (productGrid) {
        const pressed = document.querySelector('.shop-filters button[aria-pressed="true"]');
        const wanted = pressed ? pressed.dataset.filter : "kAll";
        productGrid.textContent = "";
        products.forEach(p => {
          const cat = catKeys.includes(p.kategori) ? p.kategori : "kCatBook";
          const card = make("article", "product-card visible");
          card.id = slug(p.nama);
          card.dataset.cat = cat;
          card.hidden = wanted !== "kAll" && cat !== wanted;

          const cover = make("div", "cover");
          cover.setAttribute("aria-hidden", "true");
          if (text(p.gambar)) { cover.classList.add("has-img"); picture(cover, p.gambar); }
          else cover.appendChild(make("span", "", text(p.nama)));

          const body = make("div", "product-card-body");
          body.append(make("small", "", plain(cat)), make("h3", "", text(p.nama)));
          if (pick(p, "penerangan")) body.appendChild(make("p", "", pick(p, "penerangan")));
          if (pick(p, "kandungan")) body.appendChild(make("p", "contents", pick(p, "kandungan")));
          if (text(p.harga)) {
            const price = make("p", "price", text(p.harga));
            if (pick(p, "nota")) price.append(" ", make("span", "", pick(p, "nota")));
            body.appendChild(price);
          }
          const actions = make("div", "actions");
          const buy = safeLink(p.link_beli) || "mailto:tokbabah007@gmail.com?subject=" + encodeURIComponent("Minat: " + text(p.nama));
          actions.appendChild(button("btn-primary", buy.startsWith("mailto:") ? plain("kEmailMe") : plain("kGet"), buy));
          if (safeLink(p.link_preview)) actions.appendChild(button("btn-ghost", "Preview", safeLink(p.link_preview)));
          body.appendChild(actions);

          card.append(cover, body);
          productGrid.appendChild(card);
        });
      }

      if (peekList) {
        peekList.textContent = "";
        products.filter(p => text(p.gambar)).forEach(p => {
          const a = make("a");
          a.href = "karya.html#" + slug(p.nama);
          const pic = make("span", "peek-pic");
          picture(pic, p.gambar);
          a.append(pic, make("strong", "", text(p.nama)), make("em", "", text(p.harga)));
          const item = make("li");
          item.appendChild(a);
          peekList.appendChild(item);
        });
      }

      // karya.html#product-name: the card only exists now, so jump to it once
      if (productGrid && !jumped && location.hash) {
        jumped = true;
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    };

    fetch("data/products.json", { cache: "no-cache" })
      .then(response => response.ok ? response.json() : Promise.reject(response.status))
      .then(data => {
        products = (Array.isArray(data) ? data : []).filter(p => p && text(p.nama) && p.paparkan !== false);
        showProducts();
      })
      .catch(error => console.error("products.json:", error));
  }

  applyLanguage();
});
