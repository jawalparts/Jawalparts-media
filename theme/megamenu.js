/* JAWAL PARTS: show subcategories on hover in the desktop header menu */
(function () {
  if (window.__jpSubmenu) return; window.__jpSubmenu = 1;
  var css = '' +
    '@media (min-width:1024px){' +
    '#mobile-menu .main-menu>li.root-level{position:relative}' +
    '.jp-sub{position:absolute;top:100%;right:0;min-width:240px;padding:10px;margin-top:6px;background:#0f0f10;border:1px solid rgba(214,173,54,.55);border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.45);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .18s,transform .18s,visibility .18s;z-index:9999;text-align:right;direction:rtl}' +
    '.jp-sub:before{content:"";position:absolute;top:-10px;left:0;right:0;height:10px}' +
    '#mobile-menu .main-menu>li.root-level:hover>.jp-sub,#mobile-menu .main-menu>li.root-level:focus-within>.jp-sub,#mobile-menu .main-menu>li.root-level.jp-open>.jp-sub{opacity:1;visibility:visible;transform:none}' +
    '.jp-sub a{display:block !important;padding:9px 14px !important;border-radius:9px;color:#f3ead2 !important;-webkit-text-fill-color:#f3ead2 !important;font-size:14px !important;font-weight:700 !important;white-space:nowrap;background:transparent !important;line-height:1.5 !important}' +
    '.jp-sub a:hover{background:rgba(214,173,54,.14) !important;color:#e3b53f !important;-webkit-text-fill-color:#e3b53f !important}' +
    '.jp-sub a.jp-all{color:#e3b53f !important;-webkit-text-fill-color:#e3b53f !important;border-bottom:1px solid rgba(214,173,54,.25);border-radius:9px 9px 0 0;margin-bottom:4px}' +
    '.jp-sub a.jp-l2{font-size:13px !important;font-weight:600 !important;padding:6px 30px 6px 14px !important;color:#cfc4a8 !important;-webkit-text-fill-color:#cfc4a8 !important}' +
    '.jp-sub a.jp-l2:before{content:"•";margin-left:8px;color:#d6ad36}' +
    '}' +
    '@media (max-width:1023.98px){.jp-sub{display:none !important}' +
    '#mobile-menu li.jp-has{position:relative}' +
    '.jp-tg{position:absolute;left:6px;top:6px;width:38px;height:38px;border:0;border-radius:10px;background:rgba(152,112,30,.14);color:#0b0b0c;font-size:18px;line-height:38px;text-align:center;cursor:pointer;z-index:3;transition:transform .2s}' +
    'li.jp-mopen>.jp-tg{transform:rotate(180deg);background:rgba(214,173,54,.3)}' +
    '.jp-msub{display:none;margin:2px 10px 10px;padding:6px;border-right:3px solid #d6ad36;background:rgba(214,173,54,.08);border-radius:10px}' +
    'li.jp-mopen>.jp-msub{display:block}' +
    '.jp-msub a{display:block !important;padding:9px 12px !important;color:#0b0b0c !important;-webkit-text-fill-color:#0b0b0c !important;font-size:14px !important;font-weight:700 !important;background:transparent !important;border:0 !important}' +
    '.jp-msub a:active,.jp-msub a:hover{color:#b8891f !important;-webkit-text-fill-color:#b8891f !important}' +
    '.jp-msub a.jp-all{color:#98701e !important;-webkit-text-fill-color:#98701e !important}' +
    '.jp-msub a.jp-l2{font-size:13px !important;font-weight:600 !important;padding:6px 26px 6px 12px !important}' +
    '}';
  css += '.jp-node{position:relative}' +
    '.jp-node>.jp-row{display:flex;align-items:center;gap:4px}' +
    '.jp-node>.jp-row>a{flex:1}' +
    '.jp-x{flex:0 0 auto;width:30px;height:30px;border:0;border-radius:8px;background:rgba(214,173,54,.16);color:#d6ad36;font-size:14px;line-height:30px;text-align:center;cursor:pointer;transition:transform .2s}' +
    '.jp-node.jp-xopen>.jp-row>.jp-x{transform:rotate(180deg);background:rgba(214,173,54,.32)}' +
    '.jp-kids{display:none;margin:2px 14px 6px 0;padding-right:8px;border-right:2px solid rgba(214,173,54,.45)}' +
    '.jp-node.jp-xopen>.jp-kids{display:block}' +
    '.jp-msub .jp-x{color:#0b0b0c;background:rgba(152,112,30,.14)}' +
    '.jp-kids a{font-size:13px !important;font-weight:600 !important}' +
    '.jp-ic{width:30px;height:30px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-left:8px;flex:0 0 auto}' +
    '.jp-sub a:has(.jp-ic),.jp-msub a:has(.jp-ic){display:flex !important;align-items:center}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function idOf(u) { var m = String(u || '').match(/\/c(\d+)(?:[/?#]|$)/); return m ? m[1] : null; }
  function link(c, cls) {
    var a = document.createElement('a'); a.href = c.url; if (cls) a.className = cls;
    if (c.image && cls !== 'jp-all') { var im = document.createElement('img'); im.className = 'jp-ic'; im.src = c.image; im.alt = ''; im.loading = 'lazy'; a.appendChild(im); }
    a.appendChild(document.createTextNode(c.name)); return a;
  }
  function kidsOf(c) { return (c && (c.sub_categories || c.items)) || []; }
  function fill(box, c) {
    box.appendChild(link({ url: c.url, name: 'عرض كل ' + c.name }, 'jp-all'));
    kidsOf(c).forEach(function (s) {
      var k = kidsOf(s);
      if (!k.length) { box.appendChild(link(s)); return; }
      var node = document.createElement('div'); node.className = 'jp-node';
      var row = document.createElement('div'); row.className = 'jp-row';
      var x = document.createElement('button'); x.type = 'button'; x.className = 'jp-x'; x.textContent = '▾'; x.setAttribute('aria-label', 'فتح ' + s.name);
      x.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); node.classList.toggle('jp-xopen'); });
      row.appendChild(link(s)); row.appendChild(x); node.appendChild(row);
      var kids = document.createElement('div'); kids.className = 'jp-kids'; fill(kids, s); node.appendChild(kids);
      box.appendChild(node);
    });
  }
  function build(cats) {
    var byId = {};
    (cats || []).forEach(function (c) { var i = idOf(c.url); if (i) byId[i] = c; });
    document.querySelectorAll('#mobile-menu .main-menu > li.root-level').forEach(function (li) {
      if (li.querySelector('.jp-sub')) return;
      var a = li.querySelector(':scope > a'); var c = a && byId[idOf(a.href)];
      var subs = c && (c.sub_categories || c.items || []);
      if (!subs || !subs.length) return;
      var box = document.createElement('div'); box.className = 'jp-sub';
      fill(box, c);
      li.appendChild(box);
    });
    document.querySelectorAll('#mobile-menu .main-menu > li:not(.root-level)').forEach(function (li) {
      if (li.querySelector('.jp-msub')) return;
      var a = li.querySelector('a'); var c = a && byId[idOf(a.href)];
      var subs = c && (c.sub_categories || c.items || []);
      if (!subs || !subs.length) return;
      li.classList.add('jp-has');
      var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'jp-tg'; tg.setAttribute('aria-label', 'التصنيفات الفرعية'); tg.textContent = '▾';
      var box = document.createElement('div'); box.className = 'jp-msub';
      fill(box, c);
      tg.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); li.classList.toggle('jp-mopen'); });
      li.appendChild(tg); li.appendChild(box);
    });
  }
  var touch = function () { return /jptouch/.test(location.search) || (window.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches); };
  document.addEventListener('click', function (e) {
    if (!touch() || window.innerWidth < 1024) return;
    var a = e.target.closest && e.target.closest('#mobile-menu .main-menu > li.root-level > a');
    var openLis = document.querySelectorAll('#mobile-menu li.root-level.jp-open');
    if (a) {
      var li = a.parentElement;
      if (li.querySelector('.jp-sub') && !li.classList.contains('jp-open')) {
        e.preventDefault(); e.stopPropagation();
        openLis.forEach(function (x) { x.classList.remove('jp-open'); });
        li.classList.add('jp-open'); return;
      }
    }
    if (!(e.target.closest && e.target.closest('.jp-sub'))) openLis.forEach(function (x) { x.classList.remove('jp-open'); });
  }, true);
  function start() {
    if (!window.salla || !salla.api || !salla.api.request) return setTimeout(start, 400);
    salla.api.request('categories?per_page=100').then(function (r) {
      var cats = r && r.data, n = 0;
      (function tick() { build(cats); n++; if (n < 40 && !(document.querySelector('.jp-sub') && document.querySelector('.jp-msub'))) setTimeout(tick, 500); })();
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
