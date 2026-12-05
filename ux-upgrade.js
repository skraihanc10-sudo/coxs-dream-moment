/* ==========================================================================
   Cox's Dream Moment — v3.0 Velvet Rose & Champagne Pearl UX Engine
   Zero-dependency companion script: instant search, occasion filtering
   (Proposal, Birthday, Romance, Luxury, Sunset, Offers, Saved — zero dinner),
   price/offer sorting, persistent wishlist, bilingual বাংলা/EN switcher,
   full-screen photo lightbox, quick time/date selectors, sticky mobile bar,
   FAQ accordion & smooth micro-motion.
   ========================================================================== */
(function () {
  'use strict';

  const WISH_KEY = 'cdm_wishlist_v2';
  const LANG_KEY = 'cdm_lang_v2';

  // ------------------------------------------------------------------ I18N
  const DICT = {
    en: {
      'nav.decoration': 'Packages',
      'nav.drone': 'Drone & Video',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',
      'nav.bookings': 'My Bookings',
      'nav.pay': 'How to Pay',
      'header.contact': 'Contact',
      'header.bookings': 'My Bookings',
      'hero.badge': 'Cox’s Bazar’s Premier Beach Setup Studio',
      'hero.pill.proposal': '💍 Proposal',
      'hero.pill.birthday': '🎂 Birthday',
      'hero.pill.romance': '🌹 Romance',
      'hero.pill.luxury': '👑 Luxury',
      'hero.pill.drone': '🚁 Drone & Video',
      'hero.cta2': 'Drone & Video',
      'hero.pt1': 'Fresh flowers & fairy lights',
      'hero.pt2': 'Hotel pickup & drop',
      'hero.pt3': 'Free rain reschedule',
      'hero.float.title': '200+ Beach Setups',
      'hero.float.sub': 'Ready 2 hrs early · Free rain move',
      'occ.t1': 'Proposal Setups',
      'occ.s1': 'Floral arches, neon signs & petals',
      'occ.t2': 'Beach Birthdays',
      'occ.s2': 'Sunset arches, balloons & floral beach setup',
      'occ.t3': 'Anniversary & Love',
      'occ.s3': 'Romantic walkways & golden lights',
      'occ.t4': 'Drone & Cinema',
      'occ.s4': '4K aerial film & photography team',
      'sec.top': 'Most Loved Setups',
      'sec.top.sub': 'Hand-picked favorites for unforgettable sunset moments',
      'sec.all': 'All Decoration Packages',
      'sec.all.sub': 'Search by name or code, filter by occasion, or sort by price in one tap',
      'finder.search.ph': 'Search package or code (e.g. Proposal, Birthday, CDM 146)...',
      'finder.sort.featured': 'Sort: Featured First',
      'finder.sort.low': 'Price: Low to High',
      'finder.sort.high': 'Price: High to Low',
      'finder.sort.off': 'Biggest Offer %',
      'chip.all': '✨ All',
      'chip.proposal': '💍 Proposal',
      'chip.birthday': '🎂 Birthday',
      'chip.romance': '🌹 Romance',
      'chip.luxury': '👑 Luxury',
      'chip.sunset': '🌅 Sunset',
      'chip.offers': '🏷️ Offers %',
      'chip.saved': '♥ Saved',
      'finder.empty.title': 'No matching packages found',
      'finder.empty.sub': 'Try clearing your search or switching back to All packages.',
      'finder.reset': 'Show All Packages',
      'how.eyebrow': 'Simple 3-Step Booking',
      'how.title': 'From Idea to Beach Setup in Minutes',
      'how.s1.t': 'Pick Your Decoration Package',
      'how.s1.d': 'Choose your favorite beach setup, pick sunset or evening time, and add drone or photography if you wish.',
      'how.s2.t': 'Hold Your Date with 20% Advance',
      'how.s2.d': 'Pay safely to our official bKash, Nagad or QR account and track your booking anytime — no password needed.',
      'how.s3.t': 'Arrive & Celebrate',
      'how.s3.d': 'Our team sets up 2 hours early before you reach Cox’s Bazar beach. Inspect everything and pay the rest on the day.',
      'how.cta': 'See Payment Guide & Official Accounts →',
      'faq.eyebrow': 'Common Questions',
      'faq.title': 'Everything You Should Know Before Booking',
      'faq.q1': 'What happens if it rains on our event day?',
      'faq.a1': 'Zero stress — if it rains, we move your date or time completely free of charge and your advance stays 100% protected.',
      'faq.q2': 'How much advance is needed to confirm a date?',
      'faq.a2': 'A 20%–30% advance confirms your date and fresh flowers. The remaining balance is paid on the beach once your setup is ready.',
      'faq.q3': 'Are drone video, cake, or flower bouquets included?',
      'faq.a3': 'You can add our in-house Drone Video or Full Photo + Video crew in one tap on any package page. Please note: decoration packages are for beach setup only — cake and flower bouquets are not included.',
      'pd.nocake': 'Note: Decoration setup only — cake & flower bouquets are not included.',
      'faq.q4': 'How early do you set up & where on Cox’s Bazar beach?',
      'faq.a4': 'Our crew arrives at least 2 hours early at quiet, scenic spots along Cox’s Bazar Sea Beach and Marine Drive so everything is spotless before you arrive.',
      'faq.q5': 'How do I check my booking status and payment memo?',
      'faq.a5': 'Open "My Bookings" anytime with just your phone number or email — view your countdown timer, payment breakdown, receipt and live chat.',
      'pd.share': 'Share',
      'pd.zoom': 'Tap photo to zoom',
      'pd.quicktime': 'Quick slots:',
      'pd.slot.sunset': '🌅 5:00 PM Sunset',
      'pd.slot.golden': '✨ 5:30 PM Golden',
      'pd.slot.evening': '✨ 6:30 PM Evening',
      'pd.slot.night': '🌙 8:00 PM Night',
      'pd.quickdate': 'Quick date:',
      'pd.date.tomorrow': 'Tomorrow',
      'pd.date.weekend': 'This Friday',
      'pd.sticky.total': 'Estimated Total',
      'pd.sticky.book': 'Book Now',
      'pd.tab.desc': 'Description',
      'pd.tab.policy': 'Booking Policy',
      'pd.tab.faq': 'Common Questions',
      'bnav.home': 'Home',
      'bnav.packages': 'Packages',
      'bnav.drone': 'Drone',
      'bnav.bookings': 'Bookings',
      'bnav.pay': 'Pay',
      'toast.saved': 'Saved to your favorites ♥',
      'toast.unsaved': 'Removed from favorites',
      'toast.copied': 'Package link copied!',
      'toast.lang': 'Language switched to English',
      'showing': 'Showing {n} of {total} packages',
      'showing.saved': 'Showing {n} saved package(s)',
    },
    bn: {
      'nav.decoration': 'প্যাকেজসমূহ',
      'nav.drone': 'ড্রোন ও ভিডিও',
      'nav.gallery': 'গ্যালারি',
      'nav.contact': 'যোগাযোগ',
      'nav.bookings': 'আমার বুকিং',
      'nav.pay': 'পেমেন্ট নিয়ম',
      'header.contact': 'যোগাযোগ',
      'header.bookings': 'আমার বুকিং',
      'hero.badge': 'কক্সবাজারের প্রিমিয়াম বিচ ডেকোরেশন স্টুডিও',
      'hero.pill.proposal': '💍 প্রপোজাল',
      'hero.pill.birthday': '🎂 জন্মদিন',
      'hero.pill.romance': '🌹 রোমান্স',
      'hero.pill.luxury': '👑 লাক্সারি',
      'hero.pill.drone': '🚁 ড্রোন ও ভিডিও',
      'hero.cta2': 'ড্রোন ও ভিডিও',
      'hero.pt1': 'তাজা ফুল ও ফেয়ারি লাইট',
      'hero.pt2': 'হোটেল পিকআপ ও ড্রপ',
      'hero.pt3': 'বৃষ্টিতে ফ্রি তারিখ বদল',
      'hero.float.title': '২০০+ বিচ সেটআপ',
      'hero.float.sub': '২ ঘণ্টা আগেই রেডি · বৃষ্টিতে ফ্রি রিশিডিউল',
      'occ.t1': 'প্রপোজাল সেটআপ',
      'occ.s1': 'ফ্লাওয়ার আর্চ, নিয়ন সাইন ও গোলাপ পাপড়ি',
      'occ.t2': 'বিচ জন্মদিন',
      'occ.s2': 'সানসেট আর্চ, বেলুন ও বিচ ডেকোরেশন',
      'occ.t3': 'অ্যানিভার্সারি ও রোমান্স',
      'occ.s3': 'ফ্লাওয়ার ওয়াকওয়ে ও গোল্ডেন লাইটিং',
      'occ.t4': 'ড্রোন ও সিনেমা',
      'occ.s4': '৪কে ড্রোন ফিল্ম ও ফটোগ্রাফি টিম',
      'sec.top': 'সবচেয়ে জনপ্রিয় সেটআপ',
      'sec.top.sub': 'সূর্যাস্তের স্মরণীয় মুহূর্তের সেরা পছন্দগুলো',
      'sec.all': 'সব ডেকোরেশন প্যাকেজ',
      'sec.all.sub': 'এক ট্যাপে খুঁজুন, অকেশন বাছুন বা দাম অনুযায়ী সাজান',
      'finder.search.ph': 'প্যাকেজ বা কোড খুঁজুন (যেমন: Proposal, Birthday, CDM 146)...',
      'finder.sort.featured': 'সাজান: জনপ্রিয় আগে',
      'finder.sort.low': 'দাম: কম থেকে বেশি',
      'finder.sort.high': 'দাম: বেশি থেকে কম',
      'finder.sort.off': 'সর্বোচ্চ ছাড় %',
      'chip.all': '✨ সবগুলো',
      'chip.proposal': '💍 প্রপোজাল',
      'chip.birthday': '🎂 জন্মদিন',
      'chip.romance': '🌹 রোমান্স',
      'chip.luxury': '👑 লাক্সারি',
      'chip.sunset': '🌅 সানসেট',
      'chip.offers': '🏷️ অফার %',
      'chip.saved': '♥ পছন্দের',
      'finder.empty.title': 'কোনো প্যাকেজ পাওয়া যায়নি',
      'finder.empty.sub': 'সার্চ মুছে ফেলুন বা "সবগুলো" বাটনে ক্লিক করুন।',
      'finder.reset': 'সব প্যাকেজ দেখুন',
      'how.eyebrow': 'সহজ ৩ ধাপে বুকিং',
      'how.title': 'কয়েক মিনিটেই ঠিক করুন আপনার স্বপ্নের সেটআপ',
      'how.s1.t': 'পছন্দের ডেকোরেশন প্যাকেজ বাছুন',
      'how.s1.d': 'আপনার পছন্দের সেটআপ বেছে নিন, সূর্যাস্ত বা সন্ধ্যার সময় ঠিক করুন এবং চাইলে ড্রোন বা ফটোগ্রাফি যোগ করুন।',
      'how.s2.t': '২০% অ্যাডভান্সে তারিখ কনফার্ম',
      'how.s2.d': 'আমাদের অফিসিয়াল বিকাশ, নগদ বা QR-এ অ্যাডভান্স করেই বুকিং ট্র্যাক করুন — কোনো পাসওয়ার্ড লাগবে না।',
      'how.s3.t': 'এসেই সেলিব্রেট করুন',
      'how.s3.d': 'আমাদের টিম ২ ঘণ্টা আগেই কক্সবাজার বিচে সেটআপ রেডি রাখবে। এসে দেখে বাকি টাকা পরিশোধ করুন।',
      'how.cta': 'পেমেন্ট গাইড ও অফিসিয়াল অ্যাকাউন্ট দেখুন →',
      'faq.eyebrow': 'সাধারণ প্রশ্নোত্তর',
      'faq.title': 'বুকিংয়ের আগে যা জানা জরুরি',
      'faq.q1': 'অনুষ্ঠানের দিন বৃষ্টি হলে কী হবে?',
      'faq.a1': 'কোনো চিন্তা নেই — বৃষ্টি হলে সম্পূর্ণ ফ্রিতে তারিখ বা সময় পরিবর্তন করে দেওয়া হবে, আপনার অ্যাডভান্স ১০০% সুরক্ষিত থাকবে।',
      'faq.q2': 'বুকিং কনফার্ম করতে কত টাকা অ্যাডভান্স দিতে হয়?',
      'faq.a2': '২০%–৩০% অ্যাডভান্স দিয়ে তারিখ ও ফুল কনফার্ম করতে হয়। বাকি টাকা ইভেন্টের দিন বিচে সেটআপ দেখার পর দেবেন।',
      'faq.q3': 'ড্রোন ভিডিও, কেক বা ফ্লাওয়ার বুকে কি সাথে থাকে?',
      'faq.a3': 'যেকোনো প্যাকেজ পেজেই এক ট্যাপে আমাদের ড্রোন ভিডিও বা ফুল ফটো-ভিডিও টিম যোগ করা যায়। বিঃদ্রঃ ডেকোরেশন প্যাকেজ শুধুমাত্র বিচ সেটআপের জন্য — এর সাথে কোনো কেক বা ফ্লাওয়ার বুকে অন্তর্ভুক্ত থাকে না।',
      'pd.nocake': 'বিঃদ্রঃ এটি শুধুমাত্র ডেকোরেশন সেটআপ — কোনো কেক বা ফ্লাওয়ার বুকে অন্তর্ভুক্ত নয়।',
      'faq.q4': 'কত আগে সেটআপ করা হয় ও বিচের কোথায়?',
      'faq.a4': 'আমাদের টিম অন্তত ২ ঘণ্টা আগে কক্সবাজার সি-বিচ ও মেরিন ড্রাইভের নিরিবিলি সুন্দর লোকেশনে সব কিছু গুছিয়ে রাখে।',
      'faq.q5': 'বুকিংয়ের স্ট্যাটাস ও পেমেন্ট রসিদ কীভাবে দেখব?',
      'faq.a5': '"আমার বুকিং" পেজে শুধু আপনার মোবাইল নম্বর বা ইমেইল দিয়েই কাউন্টডাউন, পেমেন্ট হিসাব, রসিদ ও সরাসরি লাইভ চ্যাট দেখতে পারবেন।',
      'pd.share': 'শেয়ার',
      'pd.zoom': 'বড় করে দেখতে ট্যাপ করুন',
      'pd.quicktime': 'দ্রুত সময় বাছুন:',
      'pd.slot.sunset': '🌅 ৫:০০ PM সূর্যাস্ত',
      'pd.slot.golden': '✨ ৫:৩০ PM গোল্ডেন',
      'pd.slot.evening': '✨ ৬:৩০ PM সন্ধ্যা',
      'pd.slot.night': '🌙 ৮:০০ PM রাত',
      'pd.quickdate': 'দ্রুত তারিখ:',
      'pd.date.tomorrow': 'আগামীকাল',
      'pd.date.weekend': 'এই শুক্রবার',
      'pd.sticky.total': 'মোট হিসাব',
      'pd.sticky.book': 'বুক করুন',
      'pd.tab.desc': 'বিস্তারিত',
      'pd.tab.policy': 'বুকিং নীতিমালা',
      'pd.tab.faq': 'প্রশ্নোত্তর',
      'bnav.home': 'হোম',
      'bnav.packages': 'প্যাকেজ',
      'bnav.drone': 'ড্রোন',
      'bnav.bookings': 'বুকিং',
      'bnav.pay': 'পেমেন্ট',
      'toast.saved': 'পছন্দের তালিকায় যোগ হয়েছে ♥',
      'toast.unsaved': 'পছন্দের তালিকা থেকে সরানো হয়েছে',
      'toast.copied': 'প্যাকেজ লিংক কপি হয়েছে!',
      'toast.lang': 'ভাষা বাংলায় পরিবর্তন হয়েছে',
      'showing': 'মোট {total}টির মধ্যে {n}টি প্যাকেজ দেখানো হচ্ছে',
      'showing.saved': 'আপনার {n}টি সেভ করা প্যাকেজ',
    },
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'bn' || saved === 'en') currentLang = saved;
  } catch (_) {}

  function t(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || (DICT.en && DICT.en[key]) || key;
  }

  // ------------------------------------------------------------------ Toast
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('cdm-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cdm-toast';
      el.className = 'cdm-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2300);
  }

  // ------------------------------------------------------------------ Wishlist
  function getWishlist() {
    try {
      const raw = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw.filter(Boolean) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveWishlist(set) {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function syncWishUI() {
    const wish = getWishlist();
    document.querySelectorAll('.wish-btn[data-slug]').forEach((btn) => {
      const active = wish.has(btn.dataset.slug);
      btn.classList.toggle('is-wished', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const badge = document.getElementById('saved-count');
    if (badge) {
      badge.textContent = wish.size ? `(${wish.size})` : '';
    }
  }

  function wireWishlistPersistence() {
    if (document.body.dataset.cdmWishWired) return;
    document.body.dataset.cdmWishWired = '1';

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.wish-btn');
      if (!btn) return;
      const card = btn.closest('.product-card');
      const slug = btn.dataset.slug || (card && card.dataset.slug) || '';
      if (!slug) return;
      e.stopImmediatePropagation();
      const wish = getWishlist();
      if (wish.has(slug)) {
        wish.delete(slug);
        showToast(t('toast.unsaved'));
      } else {
        wish.add(slug);
        showToast(t('toast.saved'));
      }
      saveWishlist(wish);
      syncWishUI();
      if (typeof window.__cdmApplyFinder === 'function') window.__cdmApplyFinder();
    }, true);
  }

  // ------------------------------------------------------------------ Language Switcher
  function applyLang() {
    document.documentElement.lang = currentLang === 'bn' ? 'bn' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val && val !== key) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      const val = t(key);
      if (val && val !== key) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      btn.textContent = currentLang === 'bn' ? 'EN' : 'বাংলা';
      btn.setAttribute('aria-label', currentLang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন');
    });
    const heroCta = document.getElementById('hero-cta');
    if (heroCta) {
      if (!heroCta.dataset.origText) heroCta.dataset.origText = heroCta.textContent.trim();
      if (currentLang === 'bn' && /see the packages|explore/i.test(heroCta.dataset.origText)) {
        heroCta.textContent = 'প্যাকেজগুলো দেখুন';
      } else if (currentLang === 'en' && heroCta.dataset.origText) {
        heroCta.textContent = heroCta.dataset.origText;
      }
    }
    if (typeof window.__cdmApplyFinder === 'function') window.__cdmApplyFinder();
  }

  function wireLangToggle() {
    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', () => {
        currentLang = currentLang === 'bn' ? 'en' : 'bn';
        try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
        applyLang();
        showToast(t('toast.lang'));
      });
    });
  }

  // ------------------------------------------------------------------ Scroll Progress
  function initScrollProgress() {
    if (document.getElementById('cdm-scroll-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'cdm-scroll-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // ------------------------------------------------------------------ Package Finder (shop.html)
  // Zero-dinner categories matching Cox's Dream Moment's real decoration packages
  const OCCASION_RX = {
    proposal: /propos|rose|carpet|twilight|dream|sweet|heart/i,
    birthday: /birth|baby|celebrat/i,
    romance: /romanc|love|velvet|forever|couple|boho|surprise|moment|anniversary|ocean|glow/i,
    luxury: /luxur|royal|eleganc|premium|grand|golden/i,
    sunset: /sunset|horizon|golden|twilight|breeze|aqua|ocean|beach/i,
  };

  function initPackageFinder() {
    const finder = document.getElementById('pkg-finder');
    const grid = document.querySelector('#shop-grid > .product-grid');
    if (!finder || !grid) return;

    const searchInput = document.getElementById('pkg-search');
    const clearBtn = document.getElementById('pkg-search-clear');
    const sortSel = document.getElementById('pkg-sort');
    const chips = Array.from(finder.querySelectorAll('.pf-chip'));
    const statusEl = document.getElementById('pkg-status');
    const emptyEl = document.getElementById('pkg-empty');
    const resetBtn = document.getElementById('pkg-reset');
    const startHere = document.getElementById('start-here');

    let activeChip = 'all';

    function matchesChip(card, chip, wish) {
      if (chip === 'all') return true;
      if (chip === 'saved') return wish.has(card.dataset.slug || '');
      if (chip === 'offers') return Number(card.dataset.off || 0) > 0;
      const rx = OCCASION_RX[chip];
      if (!rx) return true;
      const hay = `${card.dataset.name || ''} ${card.dataset.cat || ''} ${card.dataset.slug || ''}`;
      return rx.test(hay);
    }

    function applyFinder() {
      const cards = Array.from(grid.querySelectorAll('.product-card'));
      if (!cards.length) return;

      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const sort = sortSel ? sortSel.value : 'featured';
      const wish = getWishlist();

      if (clearBtn) clearBtn.hidden = !q;

      const sorted = cards.slice().sort((a, b) => {
        const pa = Number(a.dataset.price || 0);
        const pb = Number(b.dataset.price || 0);
        const oa = Number(a.dataset.off || 0);
        const ob = Number(b.dataset.off || 0);
        const ia = Number(a.dataset.index || 0);
        const ib = Number(b.dataset.index || 0);
        if (sort === 'price-asc') {
          if (pa === 0 && pb > 0) return 1;
          if (pb === 0 && pa > 0) return -1;
          return pa - pb || ia - ib;
        }
        if (sort === 'price-desc') {
          return pb - pa || ia - ib;
        }
        if (sort === 'discount-desc') {
          return ob - oa || ia - ib;
        }
        return ia - ib;
      });
      sorted.forEach((c) => grid.appendChild(c));

      let shown = 0;
      sorted.forEach((card) => {
        const hay = `${card.dataset.name || ''} ${card.dataset.code || ''} ${card.dataset.slug || ''}`.toLowerCase();
        const matchQ = !q || hay.includes(q);
        const matchC = matchesChip(card, activeChip, wish);
        const vis = matchQ && matchC;
        card.style.display = vis ? '' : 'none';
        if (vis) shown++;
      });

      const isFiltered = Boolean(q) || activeChip !== 'all' || sort !== 'featured';
      if (startHere && startHere.querySelectorAll('.product-card').length > 0) {
        startHere.hidden = isFiltered;
      }

      if (statusEl) {
        const tpl = activeChip === 'saved' ? t('showing.saved') : t('showing');
        statusEl.textContent = tpl.replace('{n}', String(shown)).replace('{total}', String(cards.length));
      }
      if (emptyEl) emptyEl.hidden = shown > 0;
    }

    window.__cdmApplyFinder = applyFinder;

    if (!finder.dataset.wired) {
      finder.dataset.wired = '1';

      if (searchInput) searchInput.addEventListener('input', applyFinder);
      if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', () => {
          searchInput.value = '';
          searchInput.focus();
          applyFinder();
        });
      }
      if (sortSel) sortSel.addEventListener('change', applyFinder);
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          activeChip = chip.dataset.filter || 'all';
          chips.forEach((c) => c.classList.toggle('is-active', c === chip));
          applyFinder();
        });
      });
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (searchInput) searchInput.value = '';
          if (sortSel) sortSel.value = 'featured';
          activeChip = 'all';
          chips.forEach((c) => c.classList.toggle('is-active', c.dataset.filter === 'all'));
          applyFinder();
        });
      }

      document.querySelectorAll('[data-jump-filter]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const f = btn.dataset.jumpFilter;
          const targetChip = chips.find((c) => c.dataset.filter === f);
          if (targetChip) targetChip.click();
          const sec = document.getElementById('decoration') || finder;
          sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    applyFinder();
  }

  // ------------------------------------------------------------------ FAQ Accordion
  function initFAQ() {
    document.querySelectorAll('.faq-q').forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = '1';
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('is-open');
        const list = item.parentElement;
        if (list) {
          list.querySelectorAll('.faq-item.is-open').forEach((o) => {
            o.classList.remove('is-open');
            const ob = o.querySelector('.faq-q');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          });
        }
        if (!wasOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // ------------------------------------------------------------------ Product Page Enhancements
  function initProductEnhancements() {
    const bbSlot = document.getElementById('bb-slot');
    const bbDate = document.getElementById('bb-date');
    if (!bbSlot && !bbDate) return;

    document.body.classList.add('is-product-page');

    if (bbDate) {
      const today = new Date();
      const fmt = (d) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
      };
      bbDate.min = fmt(today);

      document.querySelectorAll('[data-quick-date]').forEach((chip) => {
        if (chip.dataset.wired) return;
        chip.dataset.wired = '1';
        chip.addEventListener('click', () => {
          const d = new Date();
          if (chip.dataset.quickDate === 'tomorrow') {
            d.setDate(d.getDate() + 1);
          } else if (chip.dataset.quickDate === 'friday') {
            const diff = (5 - d.getDay() + 7) % 7 || 7;
            d.setDate(d.getDate() + diff);
          }
          bbDate.value = fmt(d);
          document.querySelectorAll('[data-quick-date]').forEach((c) => c.classList.toggle('is-active', c === chip));
        });
      });
    }

    if (bbSlot) {
      const slotChips = Array.from(document.querySelectorAll('[data-quick-slot]'));
      const syncSlot = () => {
        slotChips.forEach((c) => c.classList.toggle('is-active', c.dataset.quickSlot === bbSlot.value));
      };
      slotChips.forEach((chip) => {
        if (chip.dataset.wired) return;
        chip.dataset.wired = '1';
        chip.addEventListener('click', () => {
          bbSlot.value = chip.dataset.quickSlot;
          bbSlot.dispatchEvent(new Event('change', { bubbles: true }));
          syncSlot();
        });
      });
      if (!bbSlot.dataset.cdmSlotWired) {
        bbSlot.dataset.cdmSlotWired = '1';
        bbSlot.addEventListener('change', syncSlot);
      }
      syncSlot();
    }

    const shareBtn = document.getElementById('pd-share-btn');
    if (shareBtn && !shareBtn.dataset.wired) {
      shareBtn.dataset.wired = '1';
      shareBtn.addEventListener('click', async () => {
        const title = (document.querySelector('.pd-info h1') || {}).textContent || document.title;
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title: title.trim(), text: `Cox's Dream Moment — ${title.trim()}`, url });
            return;
          } catch (_) {}
        }
        try {
          await navigator.clipboard.writeText(url);
          showToast(t('toast.copied'));
        } catch (_) {
          showToast(t('toast.copied'));
        }
      });
    }

    const stickyBar = document.getElementById('pd-sticky-bar');
    if (stickyBar) {
      const priceOut = document.getElementById('pd-sticky-price');
      const totalEl = document.querySelector('.bb-total-value');
      const baseEl = document.querySelector('.bb-price-value');
      const updateSticky = () => {
        if (!priceOut) return;
        const txt = (totalEl && totalEl.textContent.trim()) || (baseEl && baseEl.textContent.trim()) || 'Ask price';
        priceOut.textContent = txt;
      };
      updateSticky();
      if (totalEl && !totalEl.dataset.cdmObserved) {
        totalEl.dataset.cdmObserved = '1';
        new MutationObserver(updateSticky).observe(totalEl, { childList: true, subtree: true, characterData: true });
      }
      if (baseEl && !baseEl.dataset.cdmObserved) {
        baseEl.dataset.cdmObserved = '1';
        new MutationObserver(updateSticky).observe(baseEl, { childList: true, subtree: true, characterData: true });
      }
      const sBook = document.getElementById('pd-sticky-book');
      const sWa = document.getElementById('pd-sticky-wa');
      if (sBook && !sBook.dataset.wired) {
        sBook.dataset.wired = '1';
        sBook.addEventListener('click', () => {
          const orig = document.querySelector('.bb-book-btn');
          if (orig) orig.click();
        });
      }
      if (sWa && !sWa.dataset.wired) {
        sWa.dataset.wired = '1';
        sWa.addEventListener('click', () => {
          const orig = document.querySelector('.bb-wa-btn');
          if (orig) orig.click();
        });
      }
    }
  }

  // ------------------------------------------------------------------ Full-Screen Photo Lightbox
  function initLightbox() {
    if (document.getElementById('cdm-lightbox')) return;

    const lb = document.createElement('div');
    lb.id = 'cdm-lightbox';
    lb.className = 'cdm-lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.hidden = true;
    lb.innerHTML =
      '<button type="button" class="cdm-lb-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="cdm-lb-nav cdm-lb-prev" aria-label="Previous">&#8249;</button>' +
      '<figure class="cdm-lb-stage">' +
        '<img class="cdm-lb-img" alt="">' +
        '<figcaption class="cdm-lb-cap"></figcaption>' +
      '</figure>' +
      '<button type="button" class="cdm-lb-nav cdm-lb-next" aria-label="Next">&#8250;</button>' +
      '<div class="cdm-lb-count"></div>';
    document.body.appendChild(lb);

    const imgEl = lb.querySelector('.cdm-lb-img');
    const capEl = lb.querySelector('.cdm-lb-cap');
    const countEl = lb.querySelector('.cdm-lb-count');
    const prevBtn = lb.querySelector('.cdm-lb-prev');
    const nextBtn = lb.querySelector('.cdm-lb-next');
    const closeBtn = lb.querySelector('.cdm-lb-close');

    let items = [];
    let idx = 0;

    function render() {
      const cur = items[idx];
      if (!cur) return;
      imgEl.src = cur.src;
      imgEl.alt = cur.cap || 'Cox’s Dream Moment photo';
      capEl.textContent = cur.cap || '';
      capEl.hidden = !cur.cap;
      countEl.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : '';
      prevBtn.hidden = items.length < 2;
      nextBtn.hidden = items.length < 2;
    }

    function open(list, startIndex) {
      if (!list || !list.length) return;
      items = list;
      idx = Math.max(0, Math.min(startIndex || 0, items.length - 1));
      render();
      lb.hidden = false;
      requestAnimationFrame(() => lb.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lb.classList.remove('is-open');
      setTimeout(() => { lb.hidden = true; }, 180);
      document.body.style.overflow = '';
    }

    function step(delta) {
      if (items.length < 2) return;
      idx = (idx + delta + items.length) % items.length;
      render();
    }

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    let startX = 0;
    lb.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) startX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) step(dx > 0 ? -1 : 1);
    }, { passive: true });

    document.addEventListener('click', (e) => {
      const galItem = e.target.closest('.gallery-grid .gal-item');
      if (galItem) {
        const all = Array.from(document.querySelectorAll('.gallery-grid .gal-item'));
        const list = all.map((el) => {
          const im = el.querySelector('img');
          const cap = el.querySelector('figcaption');
          const rawSrc = im ? (im.getAttribute('src') || '') : '';
          const hiSrc = rawSrc.replace(/\/img\/\d+\//, '/img/1600/');
          return { src: hiSrc || rawSrc, cap: cap ? cap.textContent.trim() : (im ? im.alt : '') };
        }).filter((x) => x.src);
        open(list, all.indexOf(galItem));
        return;
      }

      const pdMain = e.target.closest('.pd-main-img');
      if (pdMain && !pdMain.classList.contains('is-loading')) {
        const mainImg = pdMain.querySelector('img');
        if (!mainImg || mainImg.classList.contains('is-placeholder')) return;
        const thumbs = Array.from(document.querySelectorAll('.pd-thumb'));
        let list = [];
        let startIdx = 0;
        if (thumbs.length) {
          list = thumbs.map((th, i) => {
            if (th.classList.contains('active')) startIdx = i;
            const im = th.querySelector('img');
            const src = th.dataset.full || th.dataset.mid || (im ? im.src : '');
            return { src, cap: (document.querySelector('.pd-info h1') || {}).textContent || '' };
          }).filter((x) => x.src);
        } else {
          const raw = mainImg.getAttribute('src') || '';
          list = [{ src: raw.replace(/\/img\/\d+\//, '/img/1600/'), cap: mainImg.alt || '' }];
        }
        open(list, startIdx);
      }
    });
  }

  // ------------------------------------------------------------------ Active Bottom Nav + Scroll Reveal
  function syncBottomNav() {
    const p = location.pathname.replace(/\.html$/, '') || '/';
    document.querySelectorAll('.mobile-bottom-nav a[data-route]').forEach((a) => {
      const r = a.dataset.route;
      const on = (r === 'home' && (p === '/' || p === '/shop' || p === '/index'))
        || (r === 'drone' && p === '/drone')
        || (r === 'gallery' && p === '/gallery')
        || (r === 'bookings' && p === '/my-bookings')
        || (r === 'pay' && p === '/how-to-pay')
        || (r === 'contact' && p === '/contact');
      a.classList.toggle('is-active', on);
    });
  }

  function initReveal() {
    const els = Array.from(document.querySelectorAll('.reveal-up'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach((el) => io.observe(el));
  }

  // ------------------------------------------------------------------ Boot
  function bootAll() {
    initScrollProgress();
    wireWishlistPersistence();
    wireLangToggle();
    initFAQ();
    initLightbox();
    syncBottomNav();
    initReveal();
    initPackageFinder();
    initProductEnhancements();
    syncWishUI();
    applyLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }

  window.addEventListener('cdm:content-ready', () => {
    initPackageFinder();
    initProductEnhancements();
    syncWishUI();
    applyLang();
  });
})();
