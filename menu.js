(function () {
  var st = document.createElement('style');
  st.textContent = [
    '.pf-menu-btn{display:none}',
    '@media (max-width:640px){',
    ' .brand{width:auto!important;justify-content:flex-start!important}',
    ' .pf-menu-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;margin-left:auto;border-radius:999px;border:1px solid #2c4f8c;background:#fff;color:#2c4f8c;font:700 15px "Hind Siliguri",sans-serif;cursor:pointer}',
    ' .pf-menu-btn .pf-bars{display:inline-block;width:18px;height:12px;border-top:2px solid currentColor;border-bottom:2px solid currentColor;position:relative}',
    ' .pf-menu-btn .pf-bars:after{content:"";position:absolute;left:0;right:0;top:3px;border-top:2px solid currentColor}',
    ' .pf-nav-closed > a:not(.brand){display:none!important}',
    ' .pf-nav-open > a:not(.brand){display:flex!important;width:100%;box-sizing:border-box;justify-content:flex-start;padding:14px 4px;border-top:1px solid #e8dcb8;min-height:48px;align-items:center}',
    ' .pf-nav-open > a:not(.brand):first-of-type{border-top:0}',
    '}'
  ].join('\n');
  document.head.appendChild(st);

  function init() {
    var box = document.querySelector('header nav') || document.querySelector('header');
    if (!box) return;
    var links = Array.prototype.filter.call(box.children, function (c) {
      return c.tagName === 'A' && !c.classList.contains('brand');
    });
    if (!links.length) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pf-menu-btn';
    btn.setAttribute('aria-expanded', 'false');
    var bars = document.createElement('span');
    bars.className = 'pf-bars';
    var label = document.createElement('span');
    label.textContent = 'Menu';
    btn.append(bars, label);
    box.appendChild(btn);

    box.classList.add('pf-nav-closed');
    function setOpen(open) {
      box.classList.toggle('pf-nav-open', open);
      box.classList.toggle('pf-nav-closed', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      setOpen(!box.classList.contains('pf-nav-open'));
    });
    links.forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
