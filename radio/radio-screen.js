/* Radio screen before Lesson 1 (client mock-up, 30 Nov 2026): first made for SMP 1.1, the same screen in SMP 2.1, 7.1, 8.1, 9.1, 9.2, 9.3.
   Must watch: no Skip; Continue appears when the clip ends. */
(() => {
  const AR = 'ع';
  const T = {
    /* title: the user's wording, English + Arabic, 30 Nov (verbatim) */
    title: { en: 'Communicating with Hand signals', ar: 'التواصل بإشارات الأيدي' },
    body: {
      en: 'In almost all positions you work in at the stadium you will not have a radio. Radios are primarily used by Supervisors and Managers. If you are issued a radio, you will be taught how to use it. In all other scenarios, hand signals and clear verbal communication as taught in lesson 4.1 is your first and primary means of communication.',
      /* Arabic = the four Arabic caption lines of the clip (radio-note-v3-ar-en.vtt), word for word; user, 30 Nov: 'the captions should have it approved' */
      ar: 'في أغلب المواقع اللي بتشتغل فيها بالملعب، ما راح يكون معك لاسلكي. اللاسلكي يستخدمه بشكل أساسي المشرفين والمدراء. وإذا انعطيت لاسلكي، بيعلمونك كيف تستخدمه. وفي كل الحالات الثانية، إشارات اليد والتواصل الكلامي الواضح اللي تعلمتوها في الدرس 4.1 هي وسيلتك الأولى والأساسية للتواصل.'
    },
    /* the Arabic below is the course's own approved UI wording (uiText.ar in the build), word for word */
    must: { en: 'Please watch to the end to continue.', ar: 'شاهد هذا الفيديو أولاً. يمكنك المتابعة عندما ينتهي.' },
    cont: { en: 'Continue', ar: 'متابعة' },
    pause: { en: 'Pause', ar: 'إيقاف مؤقت' },
    play: { en: 'Play', ar: 'تشغيل الفيديو' },
    again: { en: 'Watch again', ar: 'إعادة التشغيل' }
  };
  let shown = false, passing = false, seen = false;
  /* forced for every learner (user, 30 Nov): remembered only once the clip has really been watched to the end */
  /* one copy for every lesson that carries the screen (user, 30 Nov: 'forced once per lesson'): the script tag names the lesson,
     <script src="radio/radio-screen.js" data-lesson="smp71">, so each lesson remembers its own watch */
  const KEY = 'ck-radio-watched-' + ((document.currentScript && document.currentScript.dataset.lesson) || 'smp11');
  /* REVIEW LINKS ONLY (user, 4 Dec 2026: 'turn off the forced video only for the review site; forced upon scorming'):
     this copy is used only by the locked review links, never by a build or SCORM zip. Nothing is forced here, so a link
     with ?screen=n.n opens that screen; the clip stays one tap away (the link under the objectives / in the lesson menu). */
  const REVIEW_FREE = true;
  const watched = () => { if (REVIEW_FREE || seen) return true; try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const setWatched = () => { seen = true; try { localStorage.setItem(KEY, '1'); } catch (e) {} };
  const lang = () => (document.documentElement.lang || 'en').startsWith('ar') ? 'ar' : 'en';
  const t = k => T[k][lang()] || T[k].en;
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };

  const css = mk('style');
  css.textContent = `
  .rs{grid-column:1/-1;width:100%;box-sizing:border-box;max-width:760px;margin:0 auto;padding:28px 16px 40px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
  .rs h1{margin:0;font-size:clamp(1.5rem,3.6vw,2rem);line-height:1.25;text-wrap:balance}
  .rs .vw{container-type:inline-size;position:relative;width:100%;border-radius:14px;overflow:hidden;background:#000}
  .rs video{display:block;width:100%;height:auto}
  .rs .cap{position:absolute;left:0;right:0;bottom:16%;padding:0 6%;text-align:center;pointer-events:none}
  .rs .cap div{display:block;width:fit-content;margin:2px auto;padding:2px 8px;border-radius:4px;background:rgba(0,0,0,.75);color:#fff;font:600 clamp(11px,2.2cqw,16px)/1.45 system-ui,sans-serif}
  .rs .cap:empty{display:none}
  .rs .row{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
  .rs .cc{font:inherit;font-weight:600;padding:.4rem .9rem;border:1px solid currentColor;border-radius:8px;background:transparent;cursor:pointer}
  .rs p{margin:0;max-width:62ch;line-height:1.6;opacity:.85}
  .rs .must{font-weight:600;font-size:.95rem;opacity:1}
  .rs .must:empty{display:none}
  .rs [hidden]{display:none!important}
  .rs-links{display:flex;flex-wrap:wrap;gap:.15rem 1.1rem;margin:.35rem 0 .6rem}
  .cl-aside > .rs-links{flex-direction:column;margin:0 0 .7rem}
  .rs-link{display:inline-block;margin:0;padding:0;border:0;background:none;font:inherit;font-size:.9rem;font-weight:600;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;text-align:start}`;   /* the engine's .btn style showed the hidden Continue before the clip ended (fixed on the build, 30 Nov) */
  document.head.appendChild(css);

  const showScreen = (btn, free) => {   // free = opened from the link under the objectives: nothing is forced
    const main = document.querySelector('main');
    const kids = [...main.children];
    kids.forEach(k => k.style.setProperty('display', 'none', 'important'));
    const hush = () => kids.forEach(k => k.querySelectorAll('video,audio').forEach(m => { try { m.pause(); } catch (e) {} }));   // a lesson clip must not play behind this screen
    hush(); setTimeout(hush, 800);
    const s = mk('section', 'rs'); s.setAttribute('aria-labelledby', 'rs-title');
    const h = mk('h1', '', t('title')); h.id = 'rs-title';
    const vw = mk('div', 'vw');
    const v = mk('video'); v.controls = false; v.disablePictureInPicture = true; v.setAttribute('controlsList', 'nodownload noplaybackrate noremoteplayback'); v.playsInline = true; v.preload = 'auto'; v.src = 'radio/radio-note-v3-client.mp4';
    const cap = mk('div', 'cap'); cap.setAttribute('aria-hidden', 'true');
    vw.append(v, cap);
    const cc = mk('button', 'cc'); cc.type = 'button'; cc.setAttribute('aria-label', 'Captions');
    const go = mk('button', 'btn primary', t('cont')); go.type = 'button'; go.hidden = !free;
    const pp = mk('button', 'cc', t('pause')); pp.type = 'button';
    pp.onclick = () => (v.paused ? v.play().catch(() => {}) : v.pause());
    v.addEventListener('play', () => { pp.textContent = t('pause'); }); v.addEventListener('pause', () => { pp.textContent = done ? t('again') : t('play'); });
    const row = mk('div', 'row'); row.append(pp, cc, go);
    const must = mk('p', 'must', free ? '' : t('must')); must.setAttribute('aria-live', 'polite');
    const body = mk('p', '', t('body')); s.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    s.append(h, vw, row, must, body);
    main.appendChild(s); h.tabIndex = -1; h.focus(); window.scrollTo(0, 0);

    // captions: one track, Arabic line then English line per cue; EN+AR / EN / AR / off
    const modes = [['both', 'EN / ' + AR], ['en', 'EN'], ['ar', AR], ['off', 'CC off']]; let mi = lang() === 'ar' ? 2 : 0;   // Arabic page: Arabic captions first (user, 30 Nov); the button still gives EN / both / off
    const tr = mk('track'); tr.kind = 'metadata'; tr.src = 'radio/radio-note-v3-ar-en.vtt'; v.appendChild(tr); tr.track.mode = 'hidden';
    const draw = () => {
      cap.textContent = ''; cc.textContent = modes[mi][1];
      const tt = tr.track, now = v.currentTime;
      const cue = (tt.activeCues && tt.activeCues[0]) || (tt.cues && [...tt.cues].find(c => now >= c.startTime && now < c.endTime));
      if (!cue || modes[mi][0] === 'off') return;
      const [ar, en] = cue.text.split(String.fromCharCode(10));
      (modes[mi][0] === 'en' ? [en] : modes[mi][0] === 'ar' ? [ar] : [en, ar]).forEach(x => { const d = mk('div', '', x); d.dir = x === ar ? 'rtl' : 'ltr'; cap.appendChild(d); });
    };
    ['timeupdate', 'seeked', 'play'].forEach(e => v.addEventListener(e, draw)); tr.addEventListener('load', draw); tr.track.addEventListener('cuechange', draw);
    cc.onclick = () => { mi = (mi + 1) % modes.length; draw(); };

    // must watch: no jumping ahead; Continue only at the end
    let maxT = 0, done = !!free, last = 0;
    v.addEventListener('timeupdate', () => { if (!v.seeking && v.currentTime - last < 1 && v.currentTime > maxT) maxT = v.currentTime; last = v.currentTime; });
    v.addEventListener('seeking', () => { if (!done && v.currentTime > maxT + 0.3) v.currentTime = maxT; });
    v.addEventListener('ratechange', () => { if (!done && v.playbackRate !== 1) v.playbackRate = 1; });
    v.addEventListener('ended', () => {
      if (maxT < v.duration - 1) { v.currentTime = maxT; return; }   // not really watched
      done = true; setWatched(); go.hidden = false; must.textContent = ''; pp.textContent = t('again'); go.focus();
    });
    v.addEventListener('click', () => pp.click());
    // nothing else on the page works until the clip is done (menu, sections, lesson cards)
    const block = e => {
      if (done || !document.body.contains(s) || s.contains(e.target)) return;
      if (e.target.closest && e.target.closest('.cl-lang, #helpBtn, .helpdlg, [aria-label="Switch to Arabic"], .lang, button[aria-label*="Help"]')) return;
      e.preventDefault(); e.stopImmediatePropagation(); must.textContent = t('must'); must.animate && must.animate([{ opacity: .3 }, { opacity: 1 }], 400);
    };
    document.addEventListener('click', block, true);
    document.addEventListener('keydown', e => { if (!done && document.body.contains(s) && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    let closed = false;
    const keep = new MutationObserver(() => {
      if (closed || main.contains(s)) return;
      keep.disconnect();
      if (!done) setTimeout(() => { if (!up()) showScreen(null, free); }, 60);
    });
    keep.observe(main, { childList: true });
    go.onclick = () => {
      closed = true; keep.disconnect();
      s.remove(); kids.forEach(k => k.style.removeProperty('display'));
      if (btn) { passing = true; btn.click(); passing = false; }
    };
    v.play().catch(() => {});
    draw();
  };

  // catch the lesson menu's Continue (the one on the page that shows "lessons done"), once
  /* every way into the lessons is caught until the clip has been watched: any lesson card, the section numbers,
     Continue / Next / Back on any page, and the review link's Next screen button */
  const up = () => !!document.querySelector('.rs');
  document.addEventListener('click', e => {
    if (watched() || passing || up()) return;
    const btn = e.target.closest && e.target.closest('.cl-lesson, .stepper .node, .actions .btn, .rv-next');
    if (!btn || !document.querySelector('main') || document.querySelector('main > .screen.has-langpic')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    shown = true; showScreen(btn);
  }, true);
  /* a learner who comes back part-way through lands inside a lesson (the lesson list sits beside the screen): show it there too */
  /* small link under the objectives on the module home: watch the whole screen again at any time (user, 30 Nov) */
  /* the clip is always one tap away from the menus (user, 30 Nov): module home (under the objectives),
     the All lessons page, and the lesson list beside a lesson */
  const links = () => {
    const d = mk('div', 'rs-links');
    const a = mk('button', 'rs-link', String.fromCharCode(9654) + ' ' + t('title')); a.type = 'button';
    a.onclick = e => { e.preventDefault(); e.stopPropagation(); if (!up()) showScreen(null, watched()); };
    d.append(a); return d;   // only the video here (user, 30 Nov); the job aid PDF stays in the Job aids panel
  };
  const link = () => {
    if (up()) return;
    const put = (el, where) => { if (el && !el.parentElement.querySelector(':scope > .rs-links') && !el.querySelector(':scope > .rs-links')) el.insertAdjacentElement(where, links()); };
    put(document.querySelector('main .cl-home .cl-outcomes'), 'afterend');
    put(document.querySelector('main > .cl-page:not(.cl-home) .cl-title'), 'afterend');
    put(document.querySelector('main > nav.cl-aside'), 'afterbegin');
  };
  const inside = () => { link(); if (!watched() && !up() && document.querySelector('main > nav.cl-aside') && !document.querySelector('main > .screen.has-langpic')) { shown = true; showScreen(null); } };
  let started = false;
  const watch = () => { const main = document.querySelector('main'); if (started || !main) return; started = true; inside(); new MutationObserver(inside).observe(main, { childList: true, subtree: true }); };
  window.addEventListener('load', () => setTimeout(watch, 300));
  document.addEventListener('DOMContentLoaded', () => setTimeout(watch, 300));
  const tries = setInterval(() => { watch(); if (started) clearInterval(tries); }, 400);
  // review shortcut: open the page with #radio to see the screen straight away
  const peek = () => { if (location.hash === '#radio' && !shown && document.querySelector('main')) { shown = true; showScreen(null, watched()); } };
  window.addEventListener('load', () => setTimeout(peek, 600)); window.addEventListener('hashchange', () => { shown = false; peek(); });
})();
