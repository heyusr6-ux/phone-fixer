(function () {
  var NUMS = ['8801339839456', '8801751021468'];
  var LABELS = ['WhatsApp 01339-839456', 'WhatsApp 01751-021468'];

  var st = document.createElement('style');
  st.textContent = [
    '.pf-ov{position:fixed;inset:0;z-index:100;background:rgba(15,25,45,.55);display:flex;align-items:center;justify-content:center;padding:16px;animation:pfFade .25s ease both}',
    '.pf-box{position:relative;background:#fffdf7;color:#1d2f52;border-radius:22px;max-width:420px;width:100%;max-height:92vh;overflow:auto;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,.35);font-family:"Hind Siliguri",sans-serif;animation:pfUp .3s cubic-bezier(.2,.7,.2,1) both}',
    '.pf-box img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:16px;margin-bottom:14px}',
    '.pf-box h3{margin:0 0 6px;font-size:24px;line-height:1.3}',
    '.pf-box .pf-p{margin:0 0 14px;color:#475569;font-weight:600}',
    '.pf-box label{display:block;font-weight:600;margin-bottom:6px}',
    '.pf-box input{font:inherit;min-height:46px;width:100%;box-sizing:border-box;border:1px solid #94a3b8;border-radius:12px;padding:8px 14px;margin-bottom:16px}',
    '.pf-wa{display:flex;flex-direction:column;gap:10px}',
    '.pf-wa a{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:999px;background:#146c43;color:#fff;font-weight:700;text-decoration:none}',
    '.pf-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:#fff;color:#1d2f52;font-size:26px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}',
    '@keyframes pfFade{from{opacity:0}to{opacity:1}}',
    '@keyframes pfUp{from{opacity:0;translate:0 24px}to{opacity:1;translate:0 0}}',
    '@media (prefers-reduced-motion:reduce){.pf-ov,.pf-box{animation:none}}'
  ].join('\n');
  document.head.appendChild(st);

  // Bangla name of a card (stays Bangla even when the page is in English)
  function nameOf(card) {
    var el = card.querySelector('figcaption') || card.querySelector('p');
    if (!el || !el.firstChild) return '';
    var n = el.firstChild;
    return (n.__bn !== undefined ? n.__bn : n.textContent).trim();
  }

  function close(ov) {
    ov.remove();
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') { var ov = document.querySelector('.pf-ov'); if (ov) close(ov); } }

  function open(card) {
    var img = card.querySelector('img');
    var name = nameOf(card);

    var ov = document.createElement('div');
    ov.className = 'pf-ov';
    var box = document.createElement('div');
    box.className = 'pf-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');

    var x = document.createElement('button');
    x.className = 'pf-x';
    x.type = 'button';
    x.setAttribute('aria-label', 'বন্ধ করুন');
    x.textContent = '×';
    x.onclick = function () { close(ov); };

    var pic = document.createElement('img');
    pic.src = img.src;
    pic.alt = img.alt;

    var h = document.createElement('h3');
    h.textContent = name;

    var price = document.createElement('p');
    price.className = 'pf-p';
    price.textContent = 'দাম: দাম জানতে মেসেজ করুন';

    var lab = document.createElement('label');
    lab.setAttribute('for', 'pf-model');
    lab.textContent = 'ফোনের মডেল (কভার নিলে)';
    var inp = document.createElement('input');
    inp.id = 'pf-model';
    inp.type = 'text';

    var wa = document.createElement('div');
    wa.className = 'pf-wa';
    var links = NUMS.map(function (num, i) {
      var a = document.createElement('a');
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = LABELS[i];
      wa.appendChild(a);
      return a;
    });

    function update() {
      var model = inp.value.trim();
      var lines = ['আসসালামু আলাইকুম।', 'আমি এই প্রোডাক্টটি সম্পর্কে জানতে/অর্ডার করতে চাই:', '- প্রোডাক্ট: ' + name];
      if (model) lines.push('- ফোনের মডেল: ' + model);
      lines.push('দয়া করে দাম ও প্রাপ্যতা জানাবেন।');
      var text = encodeURIComponent(lines.join('\n'));
      links.forEach(function (a, i) { a.href = 'https://wa.me/' + NUMS[i] + '?text=' + text; });
    }
    inp.addEventListener('input', update);
    update();

    box.append(x, pic, h, price, lab, inp, wa);
    ov.appendChild(box);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(ov); });
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    inp.focus({ preventScroll: true });
  }

  function init() {
    var cards = Array.prototype.filter.call(
      document.querySelectorAll('section figure, main > div > div'),
      function (c) { return c.parentElement.id !== 'list' && c.querySelector('img') && nameOf(c); }
    );
    cards.forEach(function (card) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', function (e) {
        e.preventDefault();
        open(card);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
