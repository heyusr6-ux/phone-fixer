(function () {
  var DICT = {
    "ফোন ও গ্যাজেট": "Phones & Gadgets",
    "AirPods কেস": "AirPods Cases",
    "ফোন কভার": "Phone Covers",
    "গিফট আইটেম": "Gift Items",
    "সব প্রোডাক্ট": "All Products",
    "অর্ডার করুন": "Order now",
    "অর্ডার": "Order",
    "যোগাযোগ": "Contact",
    "হোম": "Home",
    "ফোন, কভার আর গিফট, সব এক দোকানে": "Phones, covers & gifts, all in one shop",
    "ঈদগাহ্ পয়েন্ট, সিলেট। পছন্দের জিনিসটা আছে কি না ফোন করে জেনে নিন।": "Eidgah Point, Sylhet. Call us to check if your item is in stock.",
    "কল করুন 01703-961509": "Call 01703-961509",
    "(একজন ক্রেতা)": "(a customer)",
    "দাম: দাম জানতে মেসেজ করুন": "Price: message us for price",
    "দাম জানতে মেসেজ করুন": "Message us for price",
    "স্মার্টফোন": "Smartphone",
    "মোবাইল গ্যাজেট": "Mobile Gadget",
    "পিক্সেল ডিজাইন কভার": "Pixel Design Cover",
    "পিক্সেল কভার": "Pixel Cover",
    "গ্লিটার ডট কভার": "Glitter Dot Cover",
    "গ্লিটার কভার": "Glitter Cover",
    "নীল কার্টুন কেস": "Blue Cartoon Case",
    "কালো-গোলাপি কেস": "Black & Pink Case",
    "গেম কন্ট্রোলার কেস": "Game Controller Case",
    "কন্ট্রোলার কেস": "Controller Case",
    "নরম পেন্সিল পাউচ": "Soft Pencil Pouch",
    "পেন্সিল পাউচ": "Pencil Pouch",
    "উলের মিনি ব্যাগ": "Woolen Mini Bag",
    "মিনি ব্যাগ": "Mini Bag",
    "ফোন সার্ভিসিং": "Phone Servicing",
    "সমস্যাটি বেছে নিন, WhatsApp-এ মেসেজ তৈরি হয়ে যাবে।": "Pick an issue and a WhatsApp message will be ready.",
    "ডিসপ্লে": "Display",
    "ব্যাটারি": "Battery",
    "চার্জিং": "Charging",
    "অন্যান্য": "Other",
    "সরাসরি মেসেজ করুন": "Message us directly",
    "আমাদের দোকানে আসুন": "Visit our shop",
    "Phone Fixer, ঈদগাহ্ পয়েন্ট, সিলেট": "Phone Fixer, Eidgah Point, Sylhet",
    "Google Maps-এ রাস্তা দেখুন": "Get directions on Google Maps",
    "প্রোঃ ইমরান আহমদ": "Prop. Imran Ahmad",
    "ঈদগাহ্ পয়েন্ট, সিলেট": "Eidgah Point, Sylhet",
    "বাজার করুন, WhatsApp-এ অর্ডার পাঠান": "Shop & send your order via WhatsApp",
    "আপনার কার্ট": "Your cart",
    "কার্টে যোগ করুন": "Add to cart",
    "কার্ট খালি।": "Your cart is empty.",
    "নাম": "Name",
    "মোবাইল নম্বর": "Mobile number",
    "ঠিকানা": "Address",
    "ফোনের মডেল (কভার নিলে)": "Phone model (for covers)",
    "ডেলিভারি": "Delivery",
    "সিলেট শহরের ভেতরে": "Inside Sylhet city",
    "সিলেটের বাইরে": "Outside Sylhet",
    "দোকান থেকে নেব": "Pick up from shop",
    "পেমেন্ট": "Payment",
    "ক্যাশ অন ডেলিভারি": "Cash on delivery",
    "বিকাশ": "bKash",
    "অর্ডার পাঠান: 01339-839456": "Send order: 01339-839456",
    "অর্ডার পাঠান: 01751-021468": "Send order: 01751-021468",
    "আগে কার্টে প্রোডাক্ট দিন": "Please add a product to your cart first",
    "WhatsApp-এ মেসেজ পাঠান": "Send on WhatsApp",
    "বন্ধ করুন": "Close",
    "ভাষা বেছে নিন": "Choose your language"
  };
  var ALT = {
    "N Phone Fixer লোগো": "N Phone Fixer logo",
    "Phone Fixer ব্যাগ ও ইয়ারবাড বক্স": "Phone Fixer bag & earbud box"
  };
  var TITLE = {
    "হোম | Phone Fixer": "Home | Phone Fixer",
    "সব প্রোডাক্ট | Phone Fixer": "All Products | Phone Fixer",
    "অর্ডার | Phone Fixer": "Order | Phone Fixer",
    "যোগাযোগ | Phone Fixer": "Contact | Phone Fixer"
  };
  var KEYS = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });

  function tr(s) {
    for (var i = 0; i < KEYS.length; i++) {
      if (s.indexOf(KEYS[i]) > -1) s = s.split(KEYS[i]).join(DICT[KEYS[i]]);
    }
    return s;
  }
  function trMap(map, s) {
    var k = Object.keys(map);
    for (var i = 0; i < k.length; i++) if (s === k[i]) return map[k[i]];
    return tr(s);
  }

  var lang = 'bn';
  try { lang = localStorage.getItem('pf-lang') === 'en' ? 'en' : 'bn'; } catch (e) {}
  var en = function () { return lang === 'en'; };

  window.pfT = function (s) { return en() ? tr(s) : s; };

  function apply() {
    document.documentElement.lang = en() ? 'en' : 'bn';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE') return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n;
    while ((n = w.nextNode())) {
      if (n.__bn === undefined) n.__bn = n.nodeValue;
      var want = en() ? tr(n.__bn) : n.__bn;
      if (n.nodeValue !== want) n.nodeValue = want;
    }
    document.querySelectorAll('[alt]').forEach(function (el) {
      if (el.__alt === undefined) el.__alt = el.getAttribute('alt');
      var want = en() ? trMap(ALT, el.__alt) : el.__alt;
      if (el.getAttribute('alt') !== want) el.setAttribute('alt', want);
    });
    if (document.__t === undefined) document.__t = document.title;
    document.title = en() ? trMap(TITLE, document.__t) : document.__t;
    if (btn) { var lbl = en() ? 'বাংলা' : 'EN'; if (btn.textContent !== lbl) btn.textContent = lbl; }
  }

  var btn = null;
  var saved = null;
  try { saved = localStorage.getItem('pf-lang'); } catch (e) {}
  if (saved === 'en' || saved === 'bn') {
    lang = saved;
  } else {
    // first visit: pick the language from the browser automatically
    var nav = (navigator.language || 'bn').toLowerCase();
    lang = nav.indexOf('bn') === 0 ? 'bn' : 'en';
    try { localStorage.setItem('pf-lang', lang); } catch (e) {}
  }
  var asked = null;
  try { asked = localStorage.getItem('pf-asked'); } catch (e) {}

  function choose(l, ov) {
    lang = l;
    try { localStorage.setItem('pf-lang', l); localStorage.setItem('pf-asked', '1'); } catch (e) {}
    apply();
    if (ov) { ov.remove(); document.body.style.overflow = ''; }
  }

  function askLanguage() {
    var st = document.createElement('style');
    st.textContent = '.pf-l-ov{position:fixed;inset:0;z-index:200;background:rgba(15,25,45,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Hind Siliguri",sans-serif}' +
      '.pf-l-box{background:#fffdf7;color:#1d2f52;border-radius:22px;max-width:360px;width:100%;padding:26px 22px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center}' +
      '.pf-l-box h2{margin:0 0 18px;font-size:24px}' +
      '.pf-l-box button{display:block;width:100%;min-height:50px;margin:0 0 10px;border-radius:999px;border:0;font:700 17px "Hind Siliguri",sans-serif;cursor:pointer}' +
      '.pf-l-b1{background:#b8392b;color:#fff}.pf-l-b2{background:#2c4f8c;color:#fff}';
    document.head.appendChild(st);
    var ov = document.createElement('div');
    ov.className = 'pf-l-ov';
    var box = document.createElement('div');
    box.className = 'pf-l-box';
    var h = document.createElement('h2');
    h.textContent = 'ভাষা বেছে নিন';
    var b1 = document.createElement('button');
    b1.type = 'button';
    b1.className = 'pf-l-b1';
    b1.textContent = 'বাংলা';
    b1.onclick = function () { choose('bn', ov); };
    var b2 = document.createElement('button');
    b2.type = 'button';
    b2.className = 'pf-l-b2';
    b2.textContent = 'English';
    b2.onclick = function () { choose('en', ov); };
    box.append(h, b1, b2);
    ov.appendChild(box);
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
  }

  function init() {
    apply();
    if (!asked) askLanguage();
    new MutationObserver(function () { apply(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
