/* Hand signals icon under every picture and clip that shows a radio (user, 30 Nov 2026; as on the
   radio-note-protected demo). Tapping it opens the animated hand signals job aid (radio/hand-signals-job-aid.html,
   which has its own 'Download ... (PDF)' link). A clip that is playing is paused while the job aid is open.
   The script tag lists the lesson's files:  <script src="radio/radio-icons.js" data-files="a.mp4,b.jpg"> */
(() => {
  const me = document.currentScript;
  const FILES = new Set(((me && me.dataset.files) || '').split(',').map(s => s.trim()).filter(Boolean));
  if (!FILES.size) return;
  const lang = () => (document.documentElement.lang || 'en').startsWith('ar') ? 'ar' : 'en';
  /* wording already in the lessons: the job aid's title (Job aids panel) and the course's own Close */
  const T = { open: { en: 'Hand signals job aid', ar: 'إشارات اليد' }, close: { en: 'Close', ar: 'إغلاق' } };
  const t = k => T[k][lang()] || T[k].en;
  const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
  const base = s => { try { return decodeURIComponent((s || '').split('#')[0].split('?')[0].split('/').pop()); } catch (e) { return ''; } };

  const css = mk('style');
  css.textContent = `
  .rsi{display:block;margin:.45rem 0 0;padding:0;border:0;background:none;border-radius:12px;cursor:pointer;line-height:0;inline-size:max-content;max-inline-size:100%}
  .rsi img{display:block;width:130px;max-width:100%;height:auto;border-radius:12px}
  .rsi:focus-visible{outline:3px solid #b45309;outline-offset:2px}
  .rsi-over{position:absolute;inset-block-start:6px;inset-inline-end:6px;z-index:3;margin:0;box-shadow:0 2px 8px #0007}
  .rsi-over img{width:84px}
  dialog.rsi-dlg{width:min(900px,96vw);height:min(92vh,1100px);max-width:none;max-height:none;padding:0;border:0;border-radius:14px;overflow:hidden;background:#fff}
  dialog.rsi-dlg[open]{display:flex;flex-direction:column}
  dialog.rsi-dlg::backdrop{background:rgba(0,0,0,.6)}
  .rsi-head{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.55rem .9rem;background:#0C272D;color:#fff;font:600 1rem system-ui,sans-serif}
  .rsi-head button{font:inherit;padding:.35rem 1rem;border:1px solid #fff;border-radius:8px;background:transparent;color:#fff;cursor:pointer}
  .rsi-head button:focus-visible{outline:3px solid #F1EAD8;outline-offset:2px}
  dialog.rsi-dlg iframe{flex:1;width:100%;border:0;background:#fff}
  @media print{.rsi{display:none!important}}`;
  document.head.appendChild(css);

  let dlg = null;
  const open = () => {
    const paused = [...document.querySelectorAll('video,audio')].filter(m => !m.paused);
    paused.forEach(m => { try { m.pause(); } catch (e) {} });
    if (dlg) dlg.remove();
    dlg = mk('dialog', 'rsi-dlg'); dlg.setAttribute('aria-label', t('open')); dlg.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    const head = mk('div', 'rsi-head'); const h = mk('span'); h.textContent = t('open');
    const x = mk('button'); x.type = 'button'; x.textContent = t('close'); x.onclick = () => dlg.close();
    head.append(h, x);
    const f = mk('iframe'); f.src = 'radio/hand-signals-job-aid.html'; f.title = t('open');
    /* every Download in the job aid gives the PDF (user, 30 Nov): the file's own signals pop-up offers a PNG */
    f.addEventListener('load', () => { try { f.contentDocument.addEventListener('click', e => {
      const l = e.target.closest && e.target.closest('a[download]'); const pdf = f.contentDocument.querySelector('a[download$=".pdf"]');
      if (l && pdf && l !== pdf) { l.href = pdf.href; l.download = pdf.download; }
    }, true); } catch (err) {} });
    dlg.append(head, f);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { dlg.remove(); dlg = null; paused.forEach(m => { if (document.contains(m)) m.play().catch(() => {}); }); });
    document.body.appendChild(dlg); dlg.showModal(); x.focus();
  };

  const icon = over => {
    const tag = over ? 'span' : 'button';      // inside a button or a link a real <button> is not allowed
    const b = mk(tag, 'rsi' + (over ? ' rsi-over' : ''));
    if (over) { b.setAttribute('role', 'button'); b.tabIndex = 0; } else b.type = 'button';
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-label', t('open'));
    const i = mk('img'); i.src = 'radio/hand-signals-icon.png'; i.alt = ''; b.appendChild(i);
    const go = e => { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); open(); };
    b.addEventListener('click', go);
    b.addEventListener('keydown', e => { if (over && (e.key === 'Enter' || e.key === ' ')) go(e); else e.stopPropagation(); });
    return b;
  };

  const SKIP = '.cl-aside, .cl-lesson, .cl-thumb, .cl-home, .cl-page, .rs, .rsi, dialog, [hidden]';
  const srcOf = m => m.currentSrc || m.getAttribute('src') || m.getAttribute('href') || m.getAttribute('xlink:href') || ((m.querySelector && m.querySelector('source')) || {}).src || '';
  const scan = () => {
    const main = document.querySelector('main');
    if (!main) return;
    main.querySelectorAll('img, video, svg image').forEach(m => {      // svg image: the tap-the-spots pictures
      if (m.dataset.rsi || m.closest(SKIP)) return;
      const hit = FILES.has(base(srcOf(m))) || (m.tagName === 'VIDEO' && FILES.has(base(m.getAttribute('poster'))));
      if (!hit) return;
      m.dataset.rsi = '1';
      const inside = m.closest('button, a, label, [role="button"], [role="option"], [role="radio"], summary');
      if (inside) {                                   // a picture that is itself a button: small icon in its corner
        const box = m.parentElement;
        if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
        box.appendChild(icon(true));
        return;
      }
      const wrap = m.closest('.vidwrap, .imgwrap, .mx-map, figure, picture') || m.ownerSVGElement || m;
      if (wrap.nextElementSibling && wrap.nextElementSibling.classList.contains('rsi')) return;
      wrap.insertAdjacentElement('afterend', icon(false));
    });
  };
  /* pictures set as the background of a card screen (style="background-image:url(...)") */
  const scanBg = () => {
    document.querySelectorAll('main section.screen [style*="background-image"]').forEach(el => {
      if (el.dataset.rsi || el.closest(SKIP)) return;
      const u = (el.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1];
      if (!u || !FILES.has(base(u))) return;
      el.dataset.rsi = '1';
      if (el.closest('button, a, label, [role="button"]')) return;
      if (!(el.nextElementSibling && el.nextElementSibling.classList.contains('rsi'))) el.insertAdjacentElement('afterend', icon(false));
    });
  };
  let due = 0;
  const later = () => { if (!due) due = setTimeout(() => { due = 0; scan(); scanBg(); }, 120); };
  const start = () => {
    const main = document.querySelector('main');
    if (!main) return setTimeout(start, 300);
    scan(); scanBg();
    new MutationObserver(later).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'poster', 'href', 'style'] });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
