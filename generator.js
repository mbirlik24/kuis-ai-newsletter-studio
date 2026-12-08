// KUIS AI Newsletter HTML Generator
// Strictly preserves newsletter_tasarim.html design & CSS tokens + adds Brand-Kit-compliant
// full-article detail view with automatic Desktop & Mobile adaptation, TR/EN & Light/Dark support.

(function () {
  const SINGLE_MONTHS = [
    { id: '01', tr: 'Ocak', trUpper: 'OCAK', en: 'January', enUpper: 'JANUARY', shortTr: 'OCA', shortEn: 'JAN' },
    { id: '02', tr: 'Şubat', trUpper: 'ŞUBAT', en: 'February', enUpper: 'FEBRUARY', shortTr: 'ŞUB', shortEn: 'FEB' },
    { id: '03', tr: 'Mart', trUpper: 'MART', en: 'March', enUpper: 'MARCH', shortTr: 'MAR', shortEn: 'MAR' },
    { id: '04', tr: 'Nisan', trUpper: 'NİSAN', en: 'April', enUpper: 'APRIL', shortTr: 'NİS', shortEn: 'APR' },
    { id: '05', tr: 'Mayıs', trUpper: 'MAYIS', en: 'May', enUpper: 'MAY', shortTr: 'MAY', shortEn: 'MAY' },
    { id: '06', tr: 'Haziran', trUpper: 'HAZİRAN', en: 'June', enUpper: 'JUNE', shortTr: 'HAZ', shortEn: 'JUN' },
    { id: '07', tr: 'Temmuz', trUpper: 'TEMMUZ', en: 'July', enUpper: 'JULY', shortTr: 'TEM', shortEn: 'JUL' },
    { id: '08', tr: 'Ağustos', trUpper: 'AĞUSTOS', en: 'August', enUpper: 'AUGUST', shortTr: 'AĞU', shortEn: 'AUG' },
    { id: '09', tr: 'Eylül', trUpper: 'EYLÜL', en: 'September', enUpper: 'SEPTEMBER', shortTr: 'EYL', shortEn: 'SEP' },
    { id: '10', tr: 'Ekim', trUpper: 'EKİM', en: 'October', enUpper: 'OCTOBER', shortTr: 'EKİ', shortEn: 'OCT' },
    { id: '11', tr: 'Kasım', trUpper: 'KASIM', en: 'November', enUpper: 'NOVEMBER', shortTr: 'KAS', shortEn: 'NOV' },
    { id: '12', tr: 'Aralık', trUpper: 'ARALIK', en: 'December', enUpper: 'DECEMBER', shortTr: 'ARA', shortEn: 'DEC' }
  ];

  function makePair(a, b, group) {
    return {
      id: `${a.id}-${b.id}`,
      group,
      crossYear: a.id === '12' && b.id === '01',
      tr: `${a.tr} – ${b.tr}`,
      trUpper: `${a.trUpper} – ${b.trUpper}`,
      en: `${a.en} – ${b.en}`,
      enUpper: `${a.enUpper} – ${b.enUpper}`,
      trStart: a.tr, trStartUpper: a.trUpper, trEnd: b.tr, trEndUpper: b.trUpper,
      enStart: a.en, enStartUpper: a.enUpper, enEnd: b.en, enEndUpper: b.enUpper,
      shortTr: a.shortTr,
      shortEn: a.shortEn
    };
  }

  const BIMONTHLY_STD = [
    makePair(SINGLE_MONTHS[0], SINGLE_MONTHS[1], 'bimonthly'),
    makePair(SINGLE_MONTHS[2], SINGLE_MONTHS[3], 'bimonthly'),
    makePair(SINGLE_MONTHS[4], SINGLE_MONTHS[5], 'bimonthly'),
    makePair(SINGLE_MONTHS[6], SINGLE_MONTHS[7], 'bimonthly'),
    makePair(SINGLE_MONTHS[8], SINGLE_MONTHS[9], 'bimonthly'),
    makePair(SINGLE_MONTHS[10], SINGLE_MONTHS[11], 'bimonthly')
  ];

  const BIMONTHLY_ALT = [
    makePair(SINGLE_MONTHS[1], SINGLE_MONTHS[2], 'bimonthly-alt'),
    makePair(SINGLE_MONTHS[3], SINGLE_MONTHS[4], 'bimonthly-alt'),
    makePair(SINGLE_MONTHS[5], SINGLE_MONTHS[6], 'bimonthly-alt'),
    makePair(SINGLE_MONTHS[7], SINGLE_MONTHS[8], 'bimonthly-alt'),
    makePair(SINGLE_MONTHS[9], SINGLE_MONTHS[10], 'bimonthly-alt'),
    makePair(SINGLE_MONTHS[11], SINGLE_MONTHS[0], 'bimonthly-alt')
  ];

  const MONTHS = [
    ...SINGLE_MONTHS.map(m => ({ ...m, group: 'single' })),
    ...BIMONTHLY_STD,
    ...BIMONTHLY_ALT
  ];

  const COMMON_TAG_EN = {
    'Araştırma': 'Research',
    'Konferans': 'Conference',
    'Yayın': 'Publication',
    'Etkinlik': 'Event',
    'Haber': 'News',
    'Haberler': 'News',
    'Ödül': 'Award',
    'Patent': 'Patent',
    'Duyuru': 'Announcement',
    'Fırsatlar': 'Opportunities',
    'Söyleşi': 'Talk Series',
    'Seminer': 'Seminar',
    'Çalıştay': 'Workshop',
    'Etkinlikler': 'Events'
  };

  const COMMON_BTN_EN = {
    'Devamı →': 'Read more →',
    'Devamı': 'Read more →',
    'Makale →': 'Paper →',
    'Makale': 'Paper →',
    'Kayıt →': 'Register →',
    'Kayıt': 'Register →',
    'Detay →': 'Details →',
    'Detay': 'Details →',
    'İncele →': 'Explore →',
    'Başvur →': 'Apply →',
    'Video →': 'Watch →'
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Normalize user-entered URLs: auto-prefix https:// for bare domains and block unsafe schemes
  function safeUrl(raw, fallback) {
    const s = String(raw ?? '').trim();
    if (!s) return fallback || '';
    if (/^(javascript|vbscript|data):/i.test(s)) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(s)) return s;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(s)) return 'https://' + s;
    return s;
  }

  function slugify(text, fallback) {
    const s = String(text || '')
      .toLowerCase()
      .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
      .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return s || fallback || 'icerik';
  }

  function getMonthMeta(state) {
    if (state.monthMode === 'custom' && state.customPeriodTr) {
      const tr = state.customPeriodTr.trim();
      const en = (state.customPeriodEn || tr).trim();
      return {
        trTitle: tr,
        trBar: tr.toLocaleUpperCase('tr-TR'),
        enTitle: en,
        enBar: en.toUpperCase()
      };
    }
    const m = MONTHS.find(x => x.id === state.monthId) || BIMONTHLY_STD[5];
    const fallbackYr = String(new Date().getFullYear());
    const yr = String(state.year || fallbackYr).trim();
    if (m.crossYear) {
      const nextYr = String((parseInt(yr, 10) || Number(fallbackYr)) + 1);
      return {
        trTitle: `${m.trStart} ${yr} – ${m.trEnd} ${nextYr}`,
        trBar: `${m.trStartUpper} ${yr} – ${m.trEndUpper} ${nextYr}`,
        enTitle: `${m.enStart} ${yr} – ${m.enEnd} ${nextYr}`,
        enBar: `${m.enStartUpper} ${yr} – ${m.enEndUpper} ${nextYr}`
      };
    }
    return {
      trTitle: `${m.tr} ${yr}`,
      trBar: `${m.trUpper} ${yr}`,
      enTitle: `${m.en} ${yr}`,
      enBar: `${m.enUpper} ${yr}`
    };
  }

  function autoEnTag(trTag, explicitEn) {
    if (explicitEn && explicitEn.trim()) return explicitEn.trim();
    const clean = String(trTag || '').trim();
    return COMMON_TAG_EN[clean] || clean;
  }

  function autoEnBtn(trBtn, explicitEn) {
    if (explicitEn && explicitEn.trim()) return explicitEn.trim();
    const clean = String(trBtn || '').trim();
    if (COMMON_BTN_EN[clean]) return COMMON_BTN_EN[clean];
    const withoutArrow = clean.replace(/\s*→\s*$/, '').trim();
    if (COMMON_BTN_EN[withoutArrow]) return COMMON_BTN_EN[withoutArrow];
    return clean;
  }

  // Format plain/light-markdown text into clean Brand-Kit HTML paragraphs, subheadings, lists & links
  function formatInline(text) {
    let s = esc(text);
    // **bold** and *italic*
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    // [label](https://...)
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }

  function renderInlineFigure(imgObj, cardIdx, imgIdx) {
    if (!imgObj || !imgObj.src) return '';
    const wCls = ['small', 'medium', 'large', 'full'].includes(imgObj.width) ? `fig-w-${imgObj.width}` : 'fig-w-full';
    const aCls = ['left', 'right', 'center'].includes(imgObj.align) ? `fig-a-${imgObj.align}` : 'fig-a-center';
    const cap = (imgObj.caption || '').trim();
    return `<figure class="detail-figure ${wCls} ${aCls}" data-inline-idx="${imgIdx}"><img data-asset-key="card-inline-${cardIdx}-${imgIdx}" src="${esc(imgObj.src)}" alt="${esc(cap || 'Haber görseli')}">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  }

  function isRichHtml(text) {
    return /<(p|h2|h3|ul|ol|blockquote|figure|div|strong|em|u|s|span|hr|br)\b/i.test(String(text || ''));
  }

  function sanitizeRichHtml(rawHtml, inlineImages, cardIdx) {
    const imgs = Array.isArray(inlineImages) ? inlineImages : [];
    const usedImgs = new Set();
    let html = String(rawHtml || '')
      .replace(/&nbsp;|\u00A0/g, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

    // Editördeki <figure data-inline-idx="N">...</figure> bloklarını güncel boyut/hiza/alt-yazı ile tazele
    html = html.replace(/<figure\b[^>]*data-inline-idx="(\d+)"[^>]*>[\s\S]*?<\/figure>/gi, (_, idxStr) => {
      const idx = parseInt(idxStr, 10);
      if (!imgs[idx] || !imgs[idx].src) return '';
      usedImgs.add(idx);
      return renderInlineFigure(imgs[idx], cardIdx, idx);
    });

    // Link güvenliği: href değerlerini safeUrl'den geçir
    html = html.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
      const safe = safeUrl(href, '#');
      const target = /^https?:\/\//i.test(safe) ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${esc(safe)}"${target}>${inner}</a>`;
    });

    // Blockquote'a detail-quote sınıfı ekle
    html = html.replace(/<blockquote(?:\s+[^>]*)?>/gi, '<blockquote class="detail-quote">');

    // Metin içinden yanlışlıkla silinmemiş ama listede kalmış ek görseller varsa en alta ekle
    const extra = [];
    imgs.forEach((im, idx) => {
      if (!usedImgs.has(idx) && im && im.src) extra.push(renderInlineFigure(im, cardIdx, idx));
    });
    return (html.trim() + (extra.length ? '\n          ' + extra.join('\n          ') : '')).trim();
  }

  function buildImgStyle(pos, fit) {
    const parts = [];
    if (fit === 'contain') {
      parts.push('object-fit:contain');
    } else if (pos === 'top') {
      parts.push('object-position:center 20%');
    } else if (pos === 'bottom') {
      parts.push('object-position:center 80%');
    }
    return parts.length ? ` style="${parts.join(';')}"` : '';
  }

  function renderRichBody(rawText, inlineImages, cardIdx) {
    const text = String(rawText || '').replace(/\r\n/g, '\n').trim();
    const imgs = Array.isArray(inlineImages) ? inlineImages : [];
    if (isRichHtml(text)) return sanitizeRichHtml(text, imgs, cardIdx);
    const usedImgs = new Set();
    if (!text && !imgs.length) return '';
    const blocks = text ? text.split(/\n{2,}/) : [];
    const out = [];

    for (const block of blocks) {
      const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
      if (!lines.length) continue;

      const imgMatch = lines.length === 1 && lines[0].match(/^\[\[(?:GÖRSEL|GORSEL|IMG):(\d+)\]\]$/i);
      if (imgMatch) {
        const idx = parseInt(imgMatch[1], 10) - 1;
        if (imgs[idx]) {
          usedImgs.add(idx);
          out.push(renderInlineFigure(imgs[idx], cardIdx, idx));
        }
        continue;
      }

      if (lines.length === 1 && /^#{2,3}\s+/.test(lines[0])) {
        out.push(`<h3>${formatInline(lines[0].replace(/^#{2,3}\s+/, ''))}</h3>`);
        continue;
      }

      if (lines.every(l => /^>\s?/.test(l))) {
        const q = lines.map(l => formatInline(l.replace(/^>\s?/, ''))).join('<br>');
        out.push(`<blockquote class="detail-quote">${q}</blockquote>`);
        continue;
      }

      if (lines.every(l => /^[-•*]\s+/.test(l))) {
        const items = lines.map(l => `<li>${formatInline(l.replace(/^[-•*]\s+/, ''))}</li>`).join('');
        out.push(`<ul>${items}</ul>`);
        continue;
      }

      if (lines.every(l => /^\d+[.)]\s+/.test(l))) {
        const items = lines.map(l => `<li>${formatInline(l.replace(/^\d+[.)]\s+/, ''))}</li>`).join('');
        out.push(`<ol>${items}</ol>`);
        continue;
      }

      let buf = [];
      for (const line of lines) {
        const inlineImg = line.match(/^\[\[(?:GÖRSEL|GORSEL|IMG):(\d+)\]\]$/i);
        if (inlineImg) {
          if (buf.length) { out.push(`<p>${buf.join('<br>')}</p>`); buf = []; }
          const idx = parseInt(inlineImg[1], 10) - 1;
          if (imgs[idx]) {
            usedImgs.add(idx);
            out.push(renderInlineFigure(imgs[idx], cardIdx, idx));
          }
        } else if (/^#{2,3}\s+/.test(line)) {
          if (buf.length) { out.push(`<p>${buf.join('<br>')}</p>`); buf = []; }
          out.push(`<h3>${formatInline(line.replace(/^#{2,3}\s+/, ''))}</h3>`);
        } else {
          buf.push(formatInline(line));
        }
      }
      if (buf.length) out.push(`<p>${buf.join('<br>')}</p>`);
    }

    imgs.forEach((im, idx) => {
      if (!usedImgs.has(idx) && im && im.src) {
        out.push(renderInlineFigure(im, cardIdx, idx));
      }
    });
    return out.join('\n          ');
  }

  // Lucide Icons (MIT open-source) — clean, minimal, stroke-width 2.25
  const SVG_ICONS = {
    arrowRight: '<svg class="ico-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg class="ico-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    chevronLeft: '<svg class="ico-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg class="ico-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>'
  };

  function renderBilingualInline(trText, enText) {
    const tr = String(trText ?? '');
    const en = String(enText ?? '').trim() || tr;
    if (tr === en) return esc(tr);
    return `<span class="i18n-tr">${esc(tr)}</span><span class="i18n-en">${esc(en)}</span>`;
  }

  // Replace trailing Unicode → or leading ← in action buttons with crisp Lucide SVG arrows
  function renderActionLabel(trText, enText) {
    const rawTr = String(trText ?? '').trim();
    const rawEn = String(enText ?? '').trim() || rawTr;
    const hasRight = /→\s*$/.test(rawTr) || /→\s*$/.test(rawEn);
    const hasLeft = /^\s*←/.test(rawTr) || /^\s*←/.test(rawEn);
    const cleanTr = rawTr.replace(/^\s*←\s*|\s*→\s*$/g, '').trim();
    const cleanEn = rawEn.replace(/^\s*←\s*|\s*→\s*$/g, '').trim();
    const label = renderBilingualInline(cleanTr, cleanEn);
    if (hasLeft) return `${SVG_ICONS.arrowLeft}<span>${label}</span>`;
    if (hasRight) return `<span>${label}</span>${SVG_ICONS.arrowRight}`;
    return label;
  }

  // Deduplicate base64 strings in embedded state JSON by referencing DOM img[data-asset-key]
  function buildSerializableState(state) {
    const clone = JSON.parse(JSON.stringify(state));
    if (clone.cover && clone.cover.image && clone.cover.image.startsWith('data:')) {
      clone.cover.image = '__DOM_ASSET__:cover';
    }
    if (Array.isArray(clone.cards)) {
      clone.cards.forEach((c, idx) => {
        if (c.image && c.image.startsWith('data:')) {
          c.image = `__DOM_ASSET__:card-${idx}`;
        }
        if (c.detailImage && c.detailImage.startsWith('data:')) {
          c.detailImage = `__DOM_ASSET__:card-detail-${idx}`;
        }
        if (Array.isArray(c.inlineImages)) {
          c.inlineImages.forEach((im, j) => {
            if (im && im.src && im.src.startsWith('data:')) {
              im.src = `__DOM_ASSET__:card-inline-${idx}-${j}`;
            }
          });
        }
      });
    }
    return JSON.stringify(clone).replace(/<\//g, '<\\/');
  }

  // opts.previewLang: stüdyo önizlemesi için başlangıç dili. Önizleme blob: adresinde açıldığından
  // ?lang=en eklenemez (tarayıcı yüklemez); dil bu yolla verilir. İndirilen HTML'de kullanılmaz.
  function generateNewsletterHTML(state, assets, opts) {
    const A = assets || window.KUIS_ASSETS || {};
    const forceEn = !!(opts && opts.previewLang === 'en');
    const kuisLogo = A.kuisLogoNeg || '';
    const kuLogo = A.kuLogoWhite || '';
    const monthMeta = getMonthMeta(state);
    const issueNo = String(state.issueNumber || '15').trim();
    const issueTr = `SAYI ${issueNo}`;
    const issueEn = `ISSUE ${issueNo}`;

    // Poppins dosyaya gömülür (fonts-data.js). Yüklenmemişse Google Fonts'a geri düşer.
    const fontCss = A.poppinsCss || (typeof window !== 'undefined' && window.KUIS_FONT_CSS) || '';
    const fontHead = fontCss
      ? `<style>/* Poppins — SIL Open Font License 1.1 */\n${fontCss}\n</style>`
      : '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">';

    const pageTitleTr = `KUIS AI Bülten · ${monthMeta.trTitle} · Sayı ${issueNo}`;
    const pageTitleEn = `KUIS AI Newsletter · ${monthMeta.enTitle} · Issue ${issueNo}`;

    // Assign stable unique slugs/IDs to cards
    const usedIds = new Set(['etkinlikler']);
    const cards = (state.cards || []).map((raw, idx) => {
      let base = slugify(raw.anchorId || raw.tagTr || raw.titleTr, `haber-${idx + 1}`);
      let uid = base;
      let n = 2;
      while (usedIds.has(uid)) { uid = `${base}-${n++}`; }
      usedIds.add(uid);
      return { ...raw, _uid: uid, _idx: idx };
    });

    // Build TOC items
    let tocItems = [];
    if (state.tocMode === 'custom' && Array.isArray(state.customToc) && state.customToc.length) {
      tocItems = state.customToc.filter(t => t.labelTr && t.href);
    } else {
      const seenLabels = new Set();
      const kucuk = t => t.toLocaleLowerCase('tr-TR');
      const showEventsBand = state.showEvents && Array.isArray(state.events) && state.events.length;
      // Etkinlikler bandı varsa "Bu sayıda" şeridinde yalnızca "Etkinlikler" görünür;
      // "Etkinlik" etiketli kartlar ayrıca listelenmez (Neziha Hanım kararı, Aralık 2026)
      if (showEventsBand) { seenLabels.add('etkinlik'); seenLabels.add('etkinlikler'); }
      cards.forEach(c => {
        const lblTr = (c.tocLabelTr || c.tagTr || '').trim();
        if (!lblTr || seenLabels.has(kucuk(lblTr))) return;
        seenLabels.add(kucuk(lblTr));
        tocItems.push({
          labelTr: lblTr,
          labelEn: autoEnTag(lblTr, c.tocLabelEn || c.tagEn),
          href: `#${c._uid}`
        });
      });
      if (showEventsBand) {
        tocItems.push({ labelTr: 'Etkinlikler', labelEn: 'Events', href: '#etkinlikler' });
      }
    }

    const tocHtml = tocItems.map(item =>
      `<a href="${esc(item.href)}" data-toc-link>${renderBilingualInline(item.labelTr, item.labelEn)}</a>`
    ).join('');

    // Cover target resolution
    const cov = state.cover || {};
    const coverHasLink = cov.linkMode !== 'none';
    let coverHref = '#';
    let coverExtraAttr = '';
    if (coverHasLink) {
      if (cov.linkMode === 'detail' && cards.length) {
        const targetCard = cards.find(c => c.id === cov.targetCardId) || cards[0];
        coverHref = `#oku=${targetCard._uid}`;
        coverExtraAttr = ` data-open-detail="${esc(targetCard._uid)}"`;
      } else if (cov.linkMode === 'url' && cov.customUrl) {
        coverHref = safeUrl(cov.customUrl, '#');
        if (/^https?:\/\//i.test(coverHref)) coverExtraAttr = ' target="_blank" rel="noopener"';
      } else {
        const targetCard = cards.find(c => c.id === cov.targetCardId) || cards[0];
        coverHref = targetCard ? `#${targetCard._uid}` : '#';
      }
    }

    const coverTitleInner = renderBilingualInline(cov.titleTr, cov.titleEn);
    const coverHeadlineHtml = coverHasLink
      ? `<h1><a href="${esc(coverHref)}"${coverExtraAttr}>${coverTitleInner}</a></h1>`
      : `<h1>${coverTitleInner}</h1>`;

    const coverFitCls = cov.imgFit === 'contain' ? ' fit-contain' : '';
    const coverImgStyle = buildImgStyle(cov.imgPos, cov.imgFit);
    const coverHtml = cov.show === false ? '' : `
    <figure class="cover${coverFitCls}">
      <img data-asset-key="cover" src="${esc(cov.image || A.sampleCover || '')}" alt="${esc(cov.altTr || cov.titleTr || 'Kapak görseli')}"${coverImgStyle}>
      <figcaption>${coverHeadlineHtml}${
        (cov.topicsTr || cov.topicsEn)
          ? `<span class="topics">${renderBilingualInline(cov.topicsTr, cov.topicsEn)}</span>`
          : ''
      }${cov.credit ? `<span class="credit">${esc(cov.credit)}</span>` : ''}</figcaption>
    </figure>`;

    // Helper to render a single card HTML
    function renderCard(c, inPair) {
      const tagColorClass = c.tagColor === 'blue' ? ' pub' : c.tagColor === 'teal' ? ' evt' : c.tagColor === 'navy' ? ' nav' : '';
      const layoutClass = inPair
        ? 'card'
        : (c.layout === 'side-right' ? 'card side flip' : 'card side');

      const btnTr = (c.buttonTr || 'Devamı →').trim();
      const btnEn = autoEnBtn(btnTr, c.buttonEn);
      const hasDetail = c.actionMode !== 'link';
      const resolvedLink = safeUrl(c.buttonUrl, '');
      const hasValidLink = Boolean(resolvedLink && resolvedLink !== '#');
      const btnHref = hasDetail ? `#oku=${c._uid}` : resolvedLink;
      const btnAttrs = hasDetail
        ? ` data-open-detail="${esc(c._uid)}"`
        : (/^https?:\/\//i.test(btnHref) ? ' target="_blank" rel="noopener"' : '');

      const quoteHtml = (c.quoteTr && c.quoteTr.trim())
        ? `\n        <blockquote>${renderBilingualInline(c.quoteTr, c.quoteEn)}${
            (c.quoteAuthorTr && c.quoteAuthorTr.trim())
              ? `<cite>${renderBilingualInline(c.quoteAuthorTr, c.quoteAuthorEn)}</cite>`
              : ''
          }</blockquote>`
        : '';

      const citeHtml = (c.citationTr && c.citationTr.trim())
        ? `\n        <p class="cite">${renderBilingualInline(c.citationTr, c.citationEn)}${
            (c.citationVenueTr && c.citationVenueTr.trim())
              ? ` · <i>${renderBilingualInline(c.citationVenueTr, c.citationVenueEn)}</i>`
              : ''
          }${c.citationYear ? `, ${esc(c.citationYear)}` : ''}</p>`
        : '';

      const actionHtml = (btnTr && (hasDetail || hasValidLink))
        ? `\n        <a class="more" href="${esc(btnHref)}"${btnAttrs}>${renderActionLabel(btnTr, btnEn)}</a>`
        : '';

      const mediaFitCls = c.imgFit === 'contain' ? ' fit-contain' : '';
      const cardImgStyle = buildImgStyle(c.imgPos, c.imgFit);
      const mediaHtml = c.image
        ? `<div class="media${mediaFitCls}"><img data-asset-key="card-${c._idx}" src="${esc(c.image)}" alt="${esc(c.altTr || c.titleTr || '')}"${cardImgStyle}>${
            c.tagTr ? `<span class="tag${tagColorClass}">${renderBilingualInline(c.tagTr, autoEnTag(c.tagTr, c.tagEn))}</span>` : ''
          }${c.credit ? `<span class="credit">${esc(c.credit)}</span>` : ''}</div>`
        : '';

      return `<article class="${layoutClass}${!c.image ? ' no-media' : ''}" id="${esc(c._uid)}">
      ${mediaHtml}
      <div class="body">${!c.image && c.tagTr ? `<div class="inline-tag-row"><span class="tag${tagColorClass}" style="position:static;display:inline-block">${renderBilingualInline(c.tagTr, autoEnTag(c.tagTr, c.tagEn))}</span></div>` : ''}
        <h2>${renderBilingualInline(c.titleTr, c.titleEn)}</h2>
        <p class="summary">${renderBilingualInline(c.summaryTr, c.summaryEn)}</p>${quoteHtml}${citeHtml}${actionHtml}
      </div>
    </article>`;
    }

    // Group consecutive 'pair' cards into <div class="pair">...</div>
    const cardBlocks = [];
    for (let i = 0; i < cards.length; i++) {
      if (cards[i].layout === 'pair') {
        if (i + 1 < cards.length && cards[i + 1].layout === 'pair') {
          cardBlocks.push(`<div class="pair">\n      ${renderCard(cards[i], true)}\n      ${renderCard(cards[i + 1], true)}\n    </div>`);
          i++;
        } else {
          // Single half-card left over -> render cleanly as side card so there's no empty gap
          cardBlocks.push(renderCard({ ...cards[i], layout: 'side-left' }, false));
        }
      } else {
        cardBlocks.push(renderCard(cards[i], false));
      }
    }

    // Build Upcoming Events band
    let eventsHtml = '';
    if (state.showEvents !== false && Array.isArray(state.events) && state.events.length) {
      const allEventsUrlTr = safeUrl(state.allEventsUrl, 'https://ai.ku.edu.tr/events/');
      const allEventsUrlEn = safeUrl(state.allEventsUrlEn || allEventsUrlTr.replace('https://ai.ku.edu.tr/events/', 'https://ai.ku.edu.tr/en/events/'), 'https://ai.ku.edu.tr/en/events/');

      const itemsHtml = state.events.map(ev => {
        const isTba = ev.dateMode === 'tba';
        let monthShortTr = (ev.monthShortTr || 'ARA').trim();
        let monthShortEn = (ev.monthShortEn || '').trim();
        if (!isTba && ev.monthId) {
          const foundM = MONTHS.find(m => m.id === ev.monthId);
          if (foundM) {
            monthShortTr = foundM.shortTr;
            monthShortEn = foundM.shortEn;
          }
        }
        if (!monthShortEn) {
          const matchM = MONTHS.find(m => m.shortTr === monthShortTr.toLocaleUpperCase('tr-TR'));
          monthShortEn = matchM ? matchM.shortEn : (isTba ? 'SOON' : monthShortTr);
        }

        const dateBox = isTba
          ? `<div class="date tba"><b>${esc(ev.dayText || '—')}</b><span>${renderBilingualInline(ev.tbaLabelTr || 'YAKINDA', ev.tbaLabelEn || 'SOON')}</span></div>`
          : `<div class="date"><b>${esc(ev.day || '01')}</b><span>${renderBilingualInline(monthShortTr, monthShortEn)}</span></div>`;

        const kindHtml = ev.kindTr
          ? `<span class="kind">${renderBilingualInline(ev.kindTr, autoEnTag(ev.kindTr, ev.kindEn))}</span>`
          : '';
        const subTextHtml = ev.subtitleTr
          ? `${kindHtml ? ' · ' : ''}${renderBilingualInline(ev.subtitleTr, ev.subtitleEn)}`
          : '';

        const evBtnTr = (ev.buttonTr || 'Detay →').trim();
        const evBtnEn = autoEnBtn(evBtnTr, ev.buttonEn);
        const evHref = safeUrl(ev.url, 'https://ai.ku.edu.tr/events/');
        const evTarget = /^https?:\/\//i.test(evHref) ? ' target="_blank" rel="noopener"' : '';

        return `        <li>${dateBox}
            <div><div class="t">${renderBilingualInline(ev.titleTr, ev.titleEn)}</div><div class="s">${kindHtml}${subTextHtml}</div></div>
            ${evBtnTr ? `<a class="go" href="${esc(evHref)}"${evTarget}>${renderActionLabel(evBtnTr, evBtnEn)}</a>` : ''}</li>`;
      }).join('\n');

      eventsHtml = `
    <!-- Etkinlikler: KUIS AI Talks + diğer tüm etkinlikler tek bantta -->
    <section class="talks" id="etkinlikler">
      <div class="head"><h3>${renderBilingualInline(state.eventsHeadingTr || 'Yaklaşan etkinlikler', state.eventsHeadingEn || 'Upcoming events')}</h3><a class="btn" data-tr-href="${esc(allEventsUrlTr)}" data-en-href="${esc(allEventsUrlEn)}" href="${esc(allEventsUrlTr)}" target="_blank" rel="noopener">${renderBilingualInline(state.allEventsBtnTr || 'Tüm etkinlikler', state.allEventsBtnEn || 'All events')}</a></div>
      <ul>
${itemsHtml}
      </ul>
    </section>`;
    }

    // Build Brand-Kit-compliant Full-Content Detail Pages (rendered inside #detail-Host for instant zero-latency switching & full SEO/accessibility)
    const detailArticlesHtml = cards.map(c => {
      const tagColorClass = c.tagColor === 'blue' ? ' pub' : c.tagColor === 'teal' ? ' evt' : c.tagColor === 'navy' ? ' nav' : '';
      const useSharedCardImg = !c.detailImage && Boolean(c.image);
      const heroImg = c.detailImage || c.image || '';
      const heroFitCls = c.imgFit === 'contain' ? ' fit-contain' : '';
      const heroImgStyle = buildImgStyle(c.imgPos, c.imgFit);
      const heroImgTag = !heroImg
        ? ''
        : useSharedCardImg
          ? `<img data-reuse-asset="card-${c._idx}" alt="${esc(c.altTr || c.titleTr || '')}"${heroImgStyle}>`
          : `<img data-asset-key="card-detail-${c._idx}" src="${esc(c.detailImage)}" alt="${esc(c.altTr || c.titleTr || '')}"${heroImgStyle}>`;

      const fullTrSource = (c.fullContentTr && c.fullContentTr.trim()) ? c.fullContentTr : c.summaryTr;
      const fullEnSource = (c.fullContentEn && c.fullContentEn.trim())
        ? c.fullContentEn
        : ((c.fullContentTr && c.fullContentTr.trim()) ? c.fullContentTr : (c.summaryEn || c.summaryTr));

      const bodyTrHtml = renderRichBody(fullTrSource, c.inlineImages, c._idx);
      const bodyEnHtml = renderRichBody(fullEnSource, c.inlineImages, c._idx);
      const sameBody = bodyTrHtml === bodyEnHtml;

      const quoteHtml = (c.quoteTr && c.quoteTr.trim())
        ? `<blockquote class="detail-quote">${renderBilingualInline(c.quoteTr, c.quoteEn)}${
            (c.quoteAuthorTr && c.quoteAuthorTr.trim())
              ? `<cite>${renderBilingualInline(c.quoteAuthorTr, c.quoteAuthorEn)}</cite>`
              : ''
          }</blockquote>`
        : '';

      const citeHtml = (c.citationTr && c.citationTr.trim())
        ? `<p class="detail-cite">${renderBilingualInline(c.citationTr, c.citationEn)}${
            (c.citationVenueTr && c.citationVenueTr.trim())
              ? ` · <i>${renderBilingualInline(c.citationVenueTr, c.citationVenueEn)}</i>`
              : ''
          }${c.citationYear ? `, ${esc(c.citationYear)}` : ''}</p>`
        : '';

      const safeExtUrl = safeUrl(c.buttonUrl, '');
      const hasExternalUrl = Boolean(safeExtUrl && safeExtUrl !== '#');
      const extLabelTr = (c.externalBtnTr || 'İlgili Bağlantıya Git →').trim();
      const extLabelEn = (c.externalBtnEn || 'Open External Link →').trim();

      // Other stories in this issue (up to 3)
      const siblings = state.showRelatedInDetail === false ? [] : cards.filter(other => other._uid !== c._uid).slice(0, 3);
      const siblingsHtml = siblings.length ? `
      <aside class="detail-related" aria-label="Bu sayıdaki diğer içerikler">
        <div class="detail-related-bar">${renderBilingualInline('Bu sayıdaki diğer başlıklar', 'More in this issue')}</div>
        <div class="detail-related-grid">
          ${siblings.map(s => {
            const sTagCls = s.tagColor === 'blue' ? ' pub' : s.tagColor === 'teal' ? ' evt' : s.tagColor === 'navy' ? ' nav' : '';
            const sHasDetail = s.actionMode !== 'link';
            const sHref = sHasDetail ? `#oku=${s._uid}` : (s.buttonUrl || `#${s._uid}`);
            const sAttr = sHasDetail
              ? ` data-open-detail="${esc(s._uid)}"`
              : (/^https?:\/\//i.test(sHref) ? ' target="_blank" rel="noopener"' : '');
            return `<a class="detail-rel-item" href="${esc(sHref)}"${sAttr}>
              ${s.tagTr ? `<span class="tag${sTagCls}">${renderBilingualInline(s.tagTr, autoEnTag(s.tagTr, s.tagEn))}</span>` : ''}
              <span class="detail-rel-title">${renderBilingualInline(s.titleTr, s.titleEn)}</span>
            </a>`;
          }).join('\n          ')}
        </div>
      </aside>` : '';

      return `
    <section class="detail-page" data-detail-id="${esc(c._uid)}" hidden>
      <nav class="detail-nav" aria-label="Haber navigasyonu">
        <a class="detail-back" href="#${esc(c._uid)}" data-close-detail="${esc(c._uid)}">${SVG_ICONS.arrowLeft}<span>${renderBilingualInline('Bültene dön', 'Back to newsletter')}</span></a>
        <span class="detail-crumb">${c.tagTr ? `${renderBilingualInline(c.tagTr, autoEnTag(c.tagTr, c.tagEn))} · ` : ''}${renderBilingualInline(monthMeta.trTitle, monthMeta.enTitle)}</span>
      </nav>
      <div class="sheet detail-sheet">
        <article class="card detail-article">
          ${heroImgTag ? `<div class="detail-hero${heroFitCls}">${heroImgTag}${c.credit ? `<span class="credit">${esc(c.credit)}</span>` : ''}</div>` : ''}
          <div class="detail-content">
            <div class="detail-head-row">
              ${c.tagTr ? `<span class="tag${tagColorClass}">${renderBilingualInline(c.tagTr, autoEnTag(c.tagTr, c.tagEn))}</span>` : ''}
              <h1 class="detail-title">${renderBilingualInline(c.titleTr, c.titleEn)}</h1>
            </div>
            ${c.authorMetaTr ? `<div class="detail-meta">${renderBilingualInline(c.authorMetaTr, c.authorMetaEn)}</div>` : ''}
            ${citeHtml}
            ${(c.showSummaryInDetail === true && c.summaryTr && c.fullContentTr && c.fullContentTr.trim() && c.summaryTr.trim() !== c.fullContentTr.trim())
              ? `<p class="detail-lead">${renderBilingualInline(c.summaryTr, c.summaryEn)}</p>`
              : ''}
            ${quoteHtml}
            <div class="detail-prose">
              ${sameBody
                ? bodyTrHtml
                : `<div class="i18n-tr-block">${bodyTrHtml}</div><div class="i18n-en-block">${bodyEnHtml}</div>`}
            </div>
            <div class="detail-actions">
              <a class="detail-btn-back" href="#${esc(c._uid)}" data-close-detail="${esc(c._uid)}">${SVG_ICONS.arrowLeft}<span>${renderBilingualInline('Bültene dön', 'Back to newsletter')}</span></a>
              ${hasExternalUrl ? `<a class="detail-btn-ext" href="${esc(safeExtUrl)}" target="_blank" rel="noopener">${renderActionLabel(extLabelTr, extLabelEn)}</a>` : ''}
            </div>
          </div>
        </article>${siblingsHtml}
      </div>
    </section>`;
    }).join('\n');

    // Prev / Next / Archive links
    const prevUrl = safeUrl(state.prevIssueUrl, '');
    const nextUrl = safeUrl(state.nextIssueUrl, '');
    const archiveUrl = safeUrl(state.archiveUrl, 'https://ai.ku.edu.tr/media/newsletter/');

    const showIssueBadge = state.showIssueBadge !== false;
    const showMonthNav = state.showMonthNav !== false;
    const showArchiveLink = state.showArchiveLink !== false;
    const showToc = state.showToc !== false;
    const showSocial = state.showSocial !== false;
    const showFooterArchive = state.showFooterArchive !== false;
    const showUnsubscribe = state.showUnsubscribe !== false;
    const showRelatedInDetail = state.showRelatedInDetail !== false;

    const prevBtnHtml = !showMonthNav ? '' : (prevUrl
      ? `<a class="nav-btn prev" href="${esc(prevUrl)}" title="Önceki sayı" data-title-tr="Önceki sayı" data-title-en="Previous issue">${SVG_ICONS.chevronLeft}</a>`
      : `<span class="nav-btn prev is-disabled" aria-disabled="true" title="Önceki sayı yok" data-title-tr="Önceki sayı yok" data-title-en="No previous issue">${SVG_ICONS.chevronLeft}</span>`);

    const nextBtnHtml = !showMonthNav ? '' : (nextUrl
      ? `<a class="nav-btn next" href="${esc(nextUrl)}" title="Sonraki sayı" data-title-tr="Sonraki sayı" data-title-en="Next issue">${SVG_ICONS.chevronRight}</a>`
      : `<span class="nav-btn next is-disabled" aria-disabled="true" title="Sonraki sayı yok" data-title-tr="Sonraki sayı yok" data-title-en="No next issue">${SVG_ICONS.chevronRight}</span>`);

    const archiveNavHtml = showArchiveLink
      ? `<a class="archive-link" href="${esc(archiveUrl)}" title="Bülten arşivi" data-title-tr="Bülten arşivi" data-title-en="Newsletter archive">${renderBilingualInline('Arşiv', 'Archive')}</a>`
      : '';

    // Footer links
    const f = state.footer || {};
    const webUrl = safeUrl(f.webUrl, '');
    const emailAddr = (f.email || '').trim();
    const linkedinUrl = safeUrl(f.linkedinUrl, '');
    const xUrl = safeUrl(f.xUrl, '');
    const instagramUrl = safeUrl(f.instagramUrl, '');
    const unsubUrl = safeUrl(f.unsubscribeUrl || (emailAddr ? `mailto:${emailAddr}?subject=Abonelikten%20%C3%A7%C4%B1k` : ''), '');

    const socialItems = [
      webUrl ? `<a href="${esc(webUrl)}" target="_blank" rel="noopener" title="Web"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.9 8zM12 4.04A13.8 13.8 0 0 1 13.9 8h-3.8A13.8 13.8 0 0 1 12 4.04zM4.26 14a7.9 7.9 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4zm.84 2h2.95a15.6 15.6 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.1 16zM8.05 8H5.1a8.03 8.03 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.05 8zM12 19.96A13.8 13.8 0 0 1 10.1 16h3.8A13.8 13.8 0 0 1 12 19.96zM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4zm.23 5.56A15.6 15.6 0 0 0 15.95 16h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14a16.5 16.5 0 0 0 0-4h3.38a7.9 7.9 0 0 1 0 4z"/></svg></a>` : '',
      emailAddr ? `<a href="mailto:${esc(emailAddr)}" title="E-posta" data-title-tr="E-posta" data-title-en="Email"><svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.5 7v.3L12 12.9l7.5-5.6V7z"/></svg></a>` : '',
      linkedinUrl ? `<a href="${esc(linkedinUrl)}" target="_blank" rel="noopener" title="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.4V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z"/></svg></a>` : '',
      xUrl ? `<a href="${esc(xUrl)}" target="_blank" rel="noopener" title="X"><svg viewBox="0 0 24 24"><path d="M18.2 2.3h3.4l-7.4 8.5 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9.1L.9 2.3h7l4.8 6.4zm-1.2 18h1.9L7.1 4.2H5.1z"/></svg></a>` : '',
      instagramUrl ? `<a href="${esc(instagramUrl)}" target="_blank" rel="noopener" title="Instagram"><svg viewBox="0 0 24 24"><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.2c2.5 0 2.8 0 3.8.06 2.6.12 3.8 1.35 3.9 3.9.05 1 .06 1.3.06 3.8s0 2.8-.06 3.8c-.12 2.55-1.3 3.78-3.9 3.9-1 .05-1.3.06-3.8.06s-2.8 0-3.8-.06c-2.6-.12-3.78-1.36-3.9-3.9C4.2 14.8 4.2 14.5 4.2 12s0-2.8.06-3.8c.12-2.56 1.32-3.78 3.9-3.9 1-.05 1.3-.06 3.8-.06zM12 2.5c-2.6 0-2.9 0-3.9.06-3.5.16-5.4 2.1-5.6 5.6C2.5 9.1 2.5 9.4 2.5 12s0 2.9.06 3.9c.16 3.5 2.1 5.4 5.6 5.6 1 .05 1.3.06 3.9.06s2.9 0 3.9-.06c3.5-.16 5.4-2.1 5.6-5.6.05-1 .06-1.3.06-3.9s0-2.9-.06-3.9c-.16-3.5-2.1-5.4-5.6-5.6-1-.05-1.3-.06-3.9-.06z"/></svg></a>` : ''
    ].filter(Boolean).join('\n        ');

    const footerRightLinks = [
      (showFooterArchive && archiveUrl) ? `<a href="${esc(archiveUrl)}">${renderBilingualInline('Bülten arşivi', 'Newsletter archive')}</a>` : '',
      (showUnsubscribe && unsubUrl) ? `<a href="${esc(unsubUrl)}">${renderBilingualInline('Abonelikten çık', 'Unsubscribe')}</a>` : ''
    ].filter(Boolean).join(' · ');

    const defaultDark = state.defaultTheme === 'dark';
    const titleRightDefault = state.titlePosition === 'right';
    const showLangSwitch = state.showLangSwitch !== false;
    const serializedState = buildSerializableState(state);

    return `<!doctype html>
<html lang="tr"${titleRightDefault ? ' class="title-right"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(pageTitleTr)}</title>
<script>
  (function () {
    var h = location.hash || '';
    var qs = new URLSearchParams(location.search);
    var isDark = ${defaultDark ? 'true' : 'false'};
    if (h === '#dark' || h.indexOf('#dark/') === 0 || qs.get('theme') === 'dark') isDark = true;
    if (qs.get('theme') === 'light') isDark = false;
    if (!isDark) document.documentElement.classList.add('light');
    if (window.self !== window.top) document.documentElement.classList.add('in-studio');
    if (qs.get('lang') === 'en'${forceEn ? " || true" : ''}) document.documentElement.classList.add('en');
    if (qs.get('baslik') === 'sag') document.documentElement.classList.add('title-right');
    // Mobil ve masaüstü algılama (ekran genişliği + dokunmatik cihaz + userAgent)
    function syncDeviceMode() {
      var narrow = window.innerWidth <= 760 || (window.matchMedia && window.matchMedia('(max-width: 760px)').matches);
      var mobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') && window.innerWidth <= 900;
      document.documentElement.setAttribute('data-device', (narrow || mobileUA) ? 'mobile' : 'desktop');
    }
    syncDeviceMode();
    window.addEventListener('resize', syncDeviceMode, { passive: true });
    window.addEventListener('orientationchange', syncDeviceMode, { passive: true });
  })();
</script>
${fontHead}
<style>
  /* ---------- KUIS AI design tokens (newsletter_tasarim.html birebir) ---------- */
  :root.in-studio, :root.in-studio body { scrollbar-width: none; -ms-overflow-style: none; }
  :root.in-studio::-webkit-scrollbar, :root.in-studio body::-webkit-scrollbar { display: none; width: 0; height: 0; }
  :root {
    --brand-navy: #0c1b3e;      /* KUIS AI wordmark */
    --brand-blue: #2068b0;      /* KUIS AI node icon */
    --brand-sky:  #4fa6e6;
    --ku-red:     #a6192e;      /* Koç University accent */
    --band:       #081430;      /* banner / footer */
    --band-2:     #102857;      /* month bar */
    --band-3:     #2068b0;      /* summary strip */

    /* dark theme */
    --page:   #050c22;
    --sheet:  #0a1735;
    --card:   #0f2047;
    --ink:    #e9eefa;
    --mute:   #b6c3de;
    --line:   rgba(255,255,255,.10);
    --tag-bg: #2068b0;  --tag-ink: #fff;
    --link:   #7cc0f5;
    --shadow: 0 1px 0 rgba(255,255,255,.04), 0 6px 18px rgba(0,0,0,.30);
  }
  :root.light {
    --page:   #f1f4f8;
    --sheet:  #ffffff;
    --card:   #ffffff;
    --ink:    #201f2b;
    --mute:   #464e5f;
    --line:   #dfe4ee;
    --link:   #1c5fa3;
    --shadow: 0 1px 2px rgba(12,27,62,.05), 0 4px 14px rgba(12,27,62,.06);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--page); color: var(--ink); font: 13px/1.4 'Poppins', system-ui, sans-serif;
         -webkit-font-smoothing: antialiased; }

  a { color: var(--link); text-decoration: none; }
  a:hover { text-decoration: underline; }
  img { display: block; max-width: 100%; }
  .serif { font-family: 'Poppins', sans-serif; }

  /* Bilingual inline switching */
  .i18n-en, .i18n-en-block { display: none; }
  :root.en .i18n-tr, :root.en .i18n-tr-block { display: none; }
  :root.en .i18n-en { display: inline; }
  :root.en .i18n-en-block { display: block; }

  .wrap { max-width: 920px; margin: 0 auto; }

  /* ---------- 1 · utility tabs ---------- */
  .tabs { display: flex; justify-content: flex-end; gap: 2px; padding-top: 10px; }
  .tabs a, .tabs span.issue-badge { background: var(--ku-red); color: #fff; font-size: 11.5px; font-weight: 600; letter-spacing: .03em;
                        padding: 6px 11px; line-height: 1; }
  .tabs a { background: var(--ku-red); cursor: pointer; }
  .tabs a.lang { background: var(--ku-red); }
  .tabs a.lang.on { background: var(--band-2); }

  /* ---------- 2 · masthead banner (kompakt yükseklik + normal tipografi) ---------- */
  .mast { position: relative; background: var(--band); overflow: hidden; height: 72px;
          display: flex; align-items: center; gap: 16px; padding: 0 28px; }
  .mast::before { content: ""; position: absolute; inset: 0;
          background: linear-gradient(90deg, #081430 0%, #0c1b3e 55%, #102857 100%); }
  .mast > * { position: relative; }
  .mast .logo-link { display: flex; align-items: center; }
  .mast .logo { height: 48px; display: block; }
  .mast .rule { width: 1px; height: 46px; background: rgba(255,255,255,.3); }
  
  /* BÜLTEN / NEWSLETTER · iki yerleşim seçeneği: solda (varsayılan) / sağda (?baslik=sag veya tıkla) */
  /* BÜLTEN yazısı, logodaki KUIS harfleriyle aynı hizada dursun (logo görselinin üstünde düğüm çizimi var) */
  .mast-title { top: 5px;
                font: 700 22px/1 'Poppins', sans-serif; color: #fff; letter-spacing: .06em; text-transform: uppercase;
                cursor: pointer; user-select: none; }
  :root.title-right .mast .rule { display: none; }
  :root.title-right .mast .mast-title { margin-left: auto; }
  .mast-title .en { display: none; }
  :root.en .mast-title .tr { display: none; }
  :root.en .mast-title .en { display: inline-block; }

  /* ---------- 3 · month bar (oklarla kompakt ileri/geri) ---------- */
  .month { background: var(--band-2); color: #fff; display: flex; justify-content: flex-end; align-items: center;
           height: 32px; font-size: 12.5px; font-weight: 600; letter-spacing: .02em; padding-right: 14px; gap: 4px; }
  .month .nav-btn { color: #cfe3f7; display: inline-flex; align-items: center; justify-content: center; padding: 0 6px; font-size: 18px; font-weight: 700; line-height: 1; border: none; text-decoration: none; }
  .month .nav-btn:hover { color: #fff; text-decoration: none; }
  .month .nav-btn.is-disabled, .month .nav-btn.is-disabled:hover { color: #cfe3f7; opacity: .35; cursor: default; }
  .month .cur { display: inline-flex; align-items: center; padding: 0 6px; background: transparent; font-size: 12px; font-weight: 700; letter-spacing: .05em; color: #fff; }
  .month .archive-link { color: #cfe3f7; display: inline-flex; align-items: center; padding: 0 10px; font-size: 11.5px; border-left: 1px solid rgba(255,255,255,.15); margin-left: 6px; }
  .month .archive-link:hover { color: #fff; text-decoration: none; }

  .toc { background: #e3eef9; color: var(--brand-navy); display: flex; align-items: stretch; height: 32px; padding: 0 28px 0 0; font-size: 12px; }
  :root:not(.light) .toc { background: #13306a; color: #dbe7f7; }
  .toc .lbl { display: flex; align-items: center; font-weight: 700; margin-right: 10px; padding: 0 12px; background: #d2e3f4; color: var(--brand-blue); flex-shrink: 0; }
  .toc a { display: flex; align-items: center; }
  :root:not(.light) .toc .lbl { color: #8cc6f2; background: #0f2650; }
  .toc a { color: inherit; font-weight: 500; padding: 0 12px; border-left: 1px solid rgba(12,27,62,.15); line-height: 1; margin: 8px 0; }
  :root:not(.light) .toc a { border-left-color: rgba(255,255,255,.2); }
  .toc .lbl + a { border-left: none; padding-left: 0; }
  .toc a:hover { color: var(--ku-red); text-decoration: none; }

  /* ---------- 5 · sheet + cards (kompakt, sıkı hiyerarşi) ---------- */
  .sheet { background: var(--sheet); padding: 14px; display: grid; gap: 12px; }
  .card { background: var(--card); box-shadow: var(--shadow); border: 1px solid var(--line); display: grid; overflow: hidden; }
  .card.no-media { grid-template-columns: 1fr !important; grid-template-rows: auto !important; }
  .inline-tag-row { margin-bottom: 6px; }
  .card .media { background: #0b1735; position: relative; }
  .card .media.fit-contain, .cover.fit-contain, .detail-hero.fit-contain { background: #ffffff; }
  :root:not(.light) .card .media.fit-contain,
  :root:not(.light) .cover.fit-contain,
  :root:not(.light) .detail-hero.fit-contain { background: #0d1d42; }
  .card .media img { width: 100%; height: 100%; object-fit: cover; }
  .card .body { position: relative; padding: 14px 16px 14px; }

  /* Kategori etiketi fotoğrafın sağ alt köşesinde */
  .tag { background: var(--ku-red); color: var(--tag-ink);
         font-size: 10px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; padding: 3.5px 8px; line-height: 1; }
  .tag.pub { background: var(--brand-blue); }
  .tag.evt { background: #0f7a6e; }
  .tag.nav { background: var(--band-2); }
  .card .media .tag { position: absolute; right: 0; bottom: 0; }

  .card h2 { font: 600 14.5px/1.3 'Poppins', sans-serif; color: var(--ink); margin: 0 0 5px; }
  .card p.summary { font-size: 12.5px; line-height: 1.4; color: var(--mute); margin: 0; }

  .card blockquote { margin-top: 6px; padding: 3px 0 3px 8px; border-left: 3px solid var(--ku-red); color: var(--ink); font-size: 11.5px; font-style: italic; line-height: 1.35; }
  .card blockquote cite { display: block; margin-top: 2px; font-style: normal; font-size: 10.5px; font-weight: 600; color: var(--mute); }
  .card p.cite { margin-top: 4px; font-size: 11.5px; color: var(--ink); }
  .credit { position: absolute; right: 6px; bottom: 5px; color: #fff; font-size: 9.5px; opacity: .8; text-shadow: 0 1px 2px rgba(0,0,0,.6); }
  .card .media .tag ~ .credit { right: auto; left: 6px; }

  .card .more { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; font-weight: 700; font-size: 12.5px; color: var(--link);
                background: none; padding: 0; cursor: pointer; }
  .card .more:hover { color: var(--ku-red); text-decoration: underline; }

  /* Kapak */
  .cover { position: relative; margin: -6px -14px 0; }
  .cover img { width: 100%; aspect-ratio: 1200 / 440; object-fit: cover; }
  .cover figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 50px 16px 12px; color: #fff; font-size: 12.5px;
                      background: linear-gradient(to top, rgba(5,12,34,.92) 0%, rgba(5,12,34,.75) 45%, rgba(5,12,34,0) 100%); }
  .cover figcaption h1 { display: block; font: 700 18px/1.2 'Poppins', sans-serif; }
  .cover figcaption h1 a { color: #fff; }
  .cover figcaption .topics { display: block; margin-top: 2px; font-size: 12.5px; font-weight: 500; }
  .cover figcaption .credit { right: 12px; bottom: 8px; }

  /* Yan kartlar: fotoğraf yüksekliği metne göre ayarlanır, boşluk kalmaz */
  .card.side { grid-template-columns: 1fr 1fr; }
  .card.side.flip .media { order: 2; }

  @media (min-width: 761px) {
    :root:not([data-device="mobile"]) .card.side .media { min-height: 0; position: relative; }
    :root:not([data-device="mobile"]) .card.side .media img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  }

  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .pair .card { grid-template-rows: 160px 1fr; }
  .pair .card h2 { font-size: 13.5px; }

  /* Etkinlikler bandı (Talks + diğer tüm etkinlikler) */
  .talks { background: var(--band); color: #fff; display: grid; grid-template-columns: 200px 1fr; }
  .talks .head { background: var(--band-2); padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
  .talks .head h3 { font: 600 17px/1.25 'Poppins', sans-serif; }
  .talks .head a.btn { align-self: flex-start; background: var(--ku-red); color: #fff; font-weight: 700; font-size: 12.5px; padding: 6px 12px; }
  .talks ul { list-style: none; }
  .talks li { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding: 12px 20px;
              border-bottom: 1px solid rgba(255,255,255,.10); }
  .talks li:last-child { border-bottom: none; }
  .talks .date { display: flex; flex-direction: column; justify-content: center; min-width: 64px; text-align: center; border: 1px solid rgba(255,255,255,.25); padding: 4px 8px; line-height: 1.05; }
  .talks .date b { display: block; font: 700 20px/1 'Poppins', sans-serif; }
  .talks .date span { font-size: 10.5px; font-weight: 700; letter-spacing: .08em; color: var(--brand-sky); }
  .talks .t { font-weight: 600; font-size: 15px; line-height: 1.3; }
  .talks .s { color: #a9bddc; font-size: 12.5px; margin-top: 2px; }
  .talks .s .kind { font-weight: 700; color: var(--brand-sky); }
  :root.light .talks .s .kind { color: var(--brand-blue); }
  .talks .date.tba b { font-size: 16px; }
  .talks .date.tba span { font-size: 9.5px; letter-spacing: .04em; }
  .talks .go { color: #7cc0f5; font-weight: 700; font-size: 13px; white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }
  .ico-arr { width: 13.5px; height: 13.5px; flex-shrink: 0; display: inline-block; transition: transform .15s; }
  .ico-chev { width: 14.5px; height: 14.5px; flex-shrink: 0; display: inline-block; }
  .card .more:hover .ico-arr, .talks .go:hover .ico-arr, .detail-btn-ext:hover .ico-arr { transform: translateX(2px); }
  .detail-back:hover .ico-arr, .detail-btn-back:hover .ico-arr { transform: translateX(-2px); }

  :root.light .talks { background: #fff; color: var(--ink); border: 1px solid var(--line); box-shadow: var(--shadow); }
  :root.light .talks .head { background: var(--brand-navy); color: #fff; }
  :root.light .talks li { border-bottom-color: var(--line); }
  :root.light .talks .date { background: var(--brand-navy); color: #fff; border-color: var(--brand-navy); }
  :root.light .talks .s { color: var(--mute); }
  :root.light .talks .go { color: var(--link); }

  /* ---------- 6 · Marka Kitine Uygun Tam İçerik (Detay) Sayfası ---------- */
  [hidden] { display: none !important; }
  .detail-nav { background: #e3eef9; color: var(--brand-navy); display: flex; align-items: stretch; justify-content: space-between;
                min-height: 34px; padding-right: 16px; font-size: 12px; }
  :root:not(.light) .detail-nav { background: #13306a; color: #dbe7f7; }
  .detail-back { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; padding: 0 14px;
                 background: #d2e3f4; color: var(--brand-blue); text-decoration: none; }
  .detail-back:hover { background: var(--ku-red); color: #fff; text-decoration: none; }
  :root:not(.light) .detail-back { background: #0f2650; color: #8cc6f2; }
  :root:not(.light) .detail-back:hover { background: var(--ku-red); color: #fff; }
  .detail-crumb { align-self: center; font-size: 11.5px; font-weight: 600; color: var(--mute); }
  :root:not(.light) .detail-crumb { color: #b6c3de; }

  .detail-article { display: block; }
  .detail-hero { position: relative; background: #0b1735; max-height: 390px; overflow: hidden; }
  .detail-hero img { width: 100%; aspect-ratio: 16 / 8.5; max-height: 390px; object-fit: cover; }
  .detail-content { padding: 18px 22px 20px; }
  .detail-head-row { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; margin-bottom: 8px; }
  .detail-head-row .tag { flex-shrink: 0; font-size: 10.5px; padding: 4px 8px; }
  .detail-title { font: 600 19px/1.3 'Poppins', sans-serif; color: var(--ink); flex: 1; min-width: 0; }
  .detail-meta { font-size: 12px; font-weight: 500; color: var(--mute); margin-bottom: 8px; }
  .detail-cite { font-size: 12.5px; color: var(--ink); padding: 6px 10px; background: rgba(32,104,176,.08);
                 border-left: 3px solid var(--brand-blue); margin-bottom: 10px; }
  .detail-lead { font: 500 13.5px/1.48 'Poppins', sans-serif; color: var(--ink); margin-bottom: 12px;
                 padding-bottom: 10px; border-bottom: 1px solid var(--line); }
  .detail-quote { margin: 10px 0 14px; padding: 6px 12px; border-left: 3px solid var(--ku-red);
                  background: rgba(166,25,46,.04); color: var(--ink); font-size: 13px; font-style: italic; line-height: 1.45; }
  :root:not(.light) .detail-quote { background: rgba(255,255,255,.04); }
  .detail-quote cite { display: block; margin-top: 4px; font-style: normal; font-size: 11.5px; font-weight: 600; color: var(--mute); }

  .detail-prose { font: 400 13.5px/1.55 'Poppins', sans-serif; color: var(--ink); overflow-wrap: break-word; word-wrap: break-word; }
  :root.light .detail-prose { color: #2b3040; }
  .detail-prose p { margin-bottom: 11px; }
  .detail-prose p:last-child { margin-bottom: 0; }
  .detail-prose h2 { font: 700 17px/1.28 'Poppins', sans-serif; color: var(--ink); margin: 18px 0 8px; }
  .detail-prose h3 { font: 600 15px/1.3 'Poppins', sans-serif; color: var(--ink); margin: 16px 0 6px;
                     padding-left: 8px; border-left: 3px solid var(--brand-blue); }
  .detail-prose ul, .detail-prose ol { margin: 8px 0 12px 20px; }
  .detail-prose li { margin-bottom: 5px; }
  .detail-prose hr { border: 0; border-top: 1px solid var(--line); margin: 16px 0; }
  .detail-prose u { text-underline-offset: 2px; }
  .detail-prose s { text-decoration: line-through; opacity: .75; }
  .detail-prose .ql-align-center { text-align: center; }
  .detail-prose .ql-align-right { text-align: right; }
  .detail-prose .ql-align-justify { text-align: justify; }
  .detail-prose .ql-indent-1 { padding-left: 24px; }
  .detail-prose .ql-indent-2 { padding-left: 48px; }
  .detail-prose .ql-indent-3 { padding-left: 72px; }
  .detail-prose::after { content: ""; display: block; clear: both; }
  .detail-figure { margin: 14px auto; border: 1px solid var(--line); background: var(--card); overflow: hidden; }
  .detail-figure img { width: 100%; height: auto; display: block; }
  .detail-figure figcaption { padding: 6px 10px; font-size: 11.5px; color: var(--mute); border-top: 1px solid var(--line); background: rgba(12,27,62,.02); }
  .detail-figure.fig-w-full { width: 100%; }
  .detail-figure.fig-w-large { width: 80%; }
  .detail-figure.fig-w-medium { width: 60%; }
  .detail-figure.fig-w-small { width: 42%; }
  .detail-figure.fig-a-center { margin-left: auto; margin-right: auto; }
  .detail-figure.fig-a-left { float: left; margin: 4px 16px 10px 0; }
  .detail-figure.fig-a-right { float: right; margin: 4px 0 10px 16px; }
  .detail-figure.fig-w-full.fig-a-left, .detail-figure.fig-w-full.fig-a-right { float: none; margin: 14px auto; }

  .detail-actions { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--line);
                    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .detail-btn-back { display: inline-flex; align-items: center; gap: 6px; font: 600 12.5px/1 'Poppins', sans-serif;
                     color: var(--ink); border: 1.5px solid var(--line); padding: 9px 14px; text-decoration: none; }
  .detail-btn-back:hover { border-color: var(--brand-blue); color: var(--link); text-decoration: none; }
  .detail-btn-ext { display: inline-flex; align-items: center; gap: 6px; font: 700 12.5px/1 'Poppins', sans-serif;
                    background: var(--ku-red); color: #fff; padding: 10px 16px; text-decoration: none; }
  .detail-btn-ext:hover { background: #881325; color: #fff; text-decoration: none; }

  .detail-related { border: 1px solid var(--line); background: var(--card); box-shadow: var(--shadow); }
  .detail-related-bar { background: var(--band-2); color: #fff; font: 600 12px/1 'Poppins', sans-serif;
                        letter-spacing: .03em; padding: 8px 14px; text-transform: uppercase; }
  .detail-related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .detail-rel-item { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 11px 14px;
                     border-right: 1px solid var(--line); color: var(--ink); text-decoration: none; }
  .detail-rel-item:last-child { border-right: none; }
  .detail-rel-item:hover { background: rgba(32,104,176,.06); text-decoration: none; }
  .detail-rel-item:hover .detail-rel-title { color: var(--ku-red); }
  .detail-rel-title { font: 600 12.5px/1.32 'Poppins', sans-serif; color: var(--ink); }

  /* ---------- 7 · footer ---------- */
  .foot { background: var(--band); color: #b9c8e4; }
  .foot .top { display: flex; justify-content: space-between; align-items: center; padding: 16px 28px; border-top: 3px solid var(--ku-red); }
  .foot .logos { display: flex; align-items: center; gap: 18px; }
  .foot .logos img.ku { height: 34px; }
  .foot .logos .rule { width: 1px; height: 44px; background: rgba(255,255,255,.35); }
  .foot .logos img.kuis { height: 44px; }
  .foot .social { display: flex; gap: 8px; }
  .foot .social a { width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid #fff; display: grid; place-items: center; }
  .foot .social svg { width: 14px; height: 14px; fill: #fff; }
  .foot .bottom { display: flex; justify-content: space-between; padding: 10px 28px; font-size: 12px; background: #050f26; }
  .foot .bottom a { color: #b9c8e4; }
  .after { height: 30px; }

  /* ---------- print / PDF: renkler ve arka planlar korunsun, kartlar bölünmesin ---------- */
  @media print {
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .card, .talks li, .cover { break-inside: avoid; }
    .after { display: none; }
  }

  /* ---------- mobile (CSS media query + JS data-device="mobile" algılama) ---------- */
  .card > *, .pair > *, .talks > * { min-width: 0; }
  @media (max-width: 760px) {
    .tabs { display: flex; justify-content: flex-end; padding: 8px 0 0; }
    .tabs a, .tabs span.issue-badge { white-space: nowrap; padding: 6px 8px; font-size: 11px; }
    .mast { padding: 0 16px; height: 60px; gap: 10px; }
    .mast .logo { height: 36px; }
    .mast .rule { height: 34px; }
    .mast-title { font-size: 17px; top: 3px; }
    .month { height: 30px; font-size: 11px; }
    .month .cur { font-size: 11px; padding: 0 10px; }
    .toc { height: 30px; padding: 0 6px 0 0; font-size: 11.5px; overflow-x: auto; white-space: nowrap; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
    .toc::-webkit-scrollbar { display: none; }
    .toc .lbl { padding: 0 8px; margin-right: 8px; }
    .toc a { padding: 0 8px; }
    .sheet { padding: 12px; gap: 12px; }
    .cover { margin: -6px -12px 0; }
    .cover img { aspect-ratio: 4 / 3; }
    .cover figcaption { padding: 40px 14px 10px; }
    .cover figcaption h1 { font-size: 17px; }
    .cover figcaption .topics { font-size: 12px; }
    .card.side, .pair, .talks { grid-template-columns: 1fr; }
    .card.side .media { min-height: 0; aspect-ratio: 16 / 10; }
    .card.side.flip .media { order: 0; }
    .pair .card { grid-template-rows: auto 1fr; }
    .pair .card .media { aspect-ratio: 16 / 10; }
    .card .body { padding: 14px 14px 14px; }
    .card h2 { font-size: 15px; }
    .card .more { min-height: 36px; padding: 4px 0; }
    .talks .head { padding: 14px; flex-direction: row; align-items: center; justify-content: space-between; }
    .talks li { grid-template-columns: 64px 1fr; gap: 12px; padding: 12px 14px; align-items: start; }
    .talks .date { min-width: 0; width: 64px; padding: 5px 4px; }
    .talks .date b { font-size: 17px; }
    .talks .t { font-size: 13.5px; }
    .talks .go { grid-column: 2; font-size: 12px; }
    .foot .top { flex-direction: column; align-items: flex-start; gap: 12px; padding: 14px 16px; }
    .foot .bottom { flex-direction: column; gap: 4px; padding: 10px 16px; font-size: 11px; }

    /* Mobil Detay Sayfası (WCAG min 40px dokunma hedefi + tek sütun okuma düzeni) */
    .detail-nav { min-height: 40px; padding-right: 12px; }
    .detail-back { min-height: 40px; padding: 0 12px; font-size: 12px; }
    .detail-crumb { font-size: 11px; text-align: right; }
    .detail-hero img { aspect-ratio: 16 / 10; }
    .detail-content { padding: 14px 14px 16px; }
    .detail-head-row { flex-direction: column; gap: 6px; }
    .detail-head-row .tag { margin-top: 0; }
    .detail-title { font-size: 17px; line-height: 1.32; }
    .detail-prose { font-size: 13.5px; line-height: 1.58; }
    .detail-figure, .detail-figure.fig-w-large, .detail-figure.fig-w-medium, .detail-figure.fig-w-small {
      width: 100% !important; float: none !important; margin: 12px 0 !important;
    }
    .detail-actions { flex-direction: column-reverse; align-items: stretch; }
    .detail-btn-back, .detail-btn-ext { justify-content: center; min-height: 42px; font-size: 13px; }
    .detail-related-grid { grid-template-columns: 1fr; }
    .detail-rel-item { border-right: none; border-bottom: 1px solid var(--line); min-height: 44px; }
    .detail-rel-item:last-child { border-bottom: none; }
  }
  :root[data-device="mobile"] .card.side,
  :root[data-device="mobile"] .pair,
  :root[data-device="mobile"] .talks { grid-template-columns: 1fr; }
  :root[data-device="mobile"] .card.side .media { aspect-ratio: 16 / 10; position: relative; }
  :root[data-device="mobile"] .card.side .media img { position: static; width: 100%; height: 100%; }
  :root[data-device="mobile"] .card.side.flip .media { order: 0; }
  :root[data-device="mobile"] .detail-btn-back,
  :root[data-device="mobile"] .detail-btn-ext { min-height: 42px; }
</style></head>
<body>
<div class="wrap">

  <!-- 1 · utility tabs -->
  ${(showIssueBadge || showLangSwitch) ? `<div class="tabs">${
    showIssueBadge ? `<span class="issue-badge">${renderBilingualInline(issueTr, issueEn)}</span>` : ''
  }${
    showLangSwitch
      ? `<a class="lang" data-lang="tr" href="?lang=tr" title="Türkçe">TR</a><a class="lang" data-lang="en" href="?lang=en" title="English">EN</a>`
      : ''
  }</div>` : ''}

  <!-- 2 · masthead banner (kompakt yükseklik + normal tipografi) -->
  <header class="mast">
    <a class="logo-link" href="#" data-home-link title="KUIS AI Center"><img class="logo" src="${esc(kuisLogo)}" alt="KUIS AI Center"></a>
    <div class="rule"></div>
    <div class="mast-title">
      <span class="tr">BÜLTEN</span>
      <span class="en">NEWSLETTER</span>
    </div>
  </header>

  <!-- 3 · month bar (oklarla kompakt ileri/geri) -->
  <nav class="month" aria-label="Bülten arşivi">
    ${prevBtnHtml}
    <span class="cur">${renderBilingualInline(monthMeta.trBar, monthMeta.enBar)}</span>
    ${nextBtnHtml}
    ${archiveNavHtml}
  </nav>

  <!-- ANA BÜLTEN GÖRÜNÜMÜ -->
  <div id="newsletter-home-view">
    <!-- 4 · in-issue navigation strip -->
    ${(showToc && tocItems.length) ? `<nav class="toc" aria-label="Bu sayıda">
      <span class="lbl">${renderBilingualInline('Bu sayıda:', 'In this issue:')}</span>
      ${tocHtml}
    </nav>` : ''}

    <!-- 5 · content -->
    <main class="sheet">
${coverHtml}
      ${cardBlocks.join('\n\n      ')}
${eventsHtml}
    </main>
  </div>

  <!-- 6 · MARKA KİTİNE UYGUN TAM İÇERİK DETAY SAYFALARI -->
  <div id="newsletter-detail-host">
${detailArticlesHtml}
  </div>

  <!-- 7 · footer -->
  <footer class="foot">
    <div class="top">
      <div class="logos">
        <img class="ku" src="${esc(kuLogo)}" alt="Koç Üniversitesi">
        <span class="rule"></span>
        <img class="kuis" src="${esc(kuisLogo)}" alt="KUIS AI Center">
      </div>
      ${(showSocial && socialItems) ? `<div class="social">
        ${socialItems}
      </div>` : ''}
    </div>
    <div class="bottom">
      <span>${renderBilingualInline('Koç Üniversitesi İş Bankası Yapay Zekâ Merkezi', 'Koç University İş Bank Artificial Intelligence Center')}</span>
      ${footerRightLinks ? `<span>${footerRightLinks}</span>` : ''}
    </div>
  </footer>
  <div class="after"></div>
</div>
<script type="application/json" id="kuis-bulten-state">${serializedState}</script>
<script>
  (function () {
    var TITLE_TR = ${JSON.stringify(pageTitleTr).replace(/</g, '\\u003c')};
    var TITLE_EN = ${JSON.stringify(pageTitleEn).replace(/</g, '\\u003c')};
    var savedHomeScroll = 0;
    var activeDetailId = null;

    function getHomeView() { return document.getElementById('newsletter-home-view'); }
    function getDetailPages() { return Array.prototype.slice.call(document.querySelectorAll('.detail-page')); }

    function isDarkHash(h) {
      return h === '#dark' || h.indexOf('#dark/') === 0;
    }

    function parseDetailFromHash(h) {
      if (!h) return null;
      var m = h.match(/oku=([a-zA-Z0-9_-]+)/);
      return m ? m[1] : null;
    }

    function buildHash(detailId) {
      var dark = !document.documentElement.classList.contains('light');
      if (detailId) return dark ? '#dark/oku=' + detailId : '#oku=' + detailId;
      return dark ? '#dark' : '';
    }

    function ensureDetailImages(sectionEl) {
      sectionEl.querySelectorAll('img[data-reuse-asset]').forEach(function (img) {
        if (img.getAttribute('src')) return;
        var key = img.getAttribute('data-reuse-asset');
        var srcEl = document.querySelector('img[data-asset-key="' + key + '"]');
        if (srcEl && srcEl.src) img.src = srcEl.src;
      });
    }

    function showDetail(id, pushHistory, keepScroll) {
      var detailPages = getDetailPages();
      var homeView = getHomeView();
      var target = detailPages.find(function (el) { return el.getAttribute('data-detail-id') === id; });
      if (!target) { showHome(null, false); return; }
      ensureDetailImages(target);
      if (!activeDetailId) savedHomeScroll = window.scrollY || window.pageYOffset || 0;
      activeDetailId = id;
      if (homeView) homeView.hidden = true;
      detailPages.forEach(function (el) { el.hidden = (el !== target); });
      if (pushHistory) {
        try { history.pushState({ detailId: id }, '', location.pathname + location.search + buildHash(id)); } catch (e) { location.hash = buildHash(id); }
      }
      if (!keepScroll) window.scrollTo(0, 0);
      if (window.parent !== window) {
        try { window.parent.postMessage({ type: 'kuis-preview-state', detailId: activeDetailId, fromUser: Boolean(pushHistory) }, '*'); } catch (e) {}
      }
    }

    function showHome(anchorId, pushHistory, keepScroll) {
      var detailPages = getDetailPages();
      var homeView = getHomeView();
      var wasDetail = Boolean(activeDetailId);
      activeDetailId = null;
      detailPages.forEach(function (el) { el.hidden = true; });
      if (homeView) homeView.hidden = false;
      if (pushHistory) {
        var nextHash = buildHash(null);
        try { history.pushState({ detailId: null }, '', location.pathname + location.search + (nextHash || '')); } catch (e) {}
      }
      if (window.parent !== window) {
        try { window.parent.postMessage({ type: 'kuis-preview-state', detailId: null, fromUser: Boolean(pushHistory) }, '*'); } catch (e) {}
      }
      if (keepScroll) return;
      if (wasDetail) {
        window.scrollTo(0, savedHomeScroll || 0);
      } else if (anchorId) {
        var el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Delegated click handlers (in-place canlı önizleme güncellemelerinde de bozulmaz)
    document.addEventListener('click', function (e) {
      var langBtn = e.target.closest('.tabs a.lang');
      if (langBtn) {
        e.preventDefault();
        var nextLang = langBtn.getAttribute('data-lang') === 'en' ? 'en' : 'tr';
        applyLang(nextLang);
        try {
          var u = new URL(location.href);
          u.searchParams.set('lang', nextLang);
          if (document.documentElement.classList.contains('title-right')) u.searchParams.set('baslik', 'sag');
          else u.searchParams.delete('baslik');
          history.replaceState(history.state, '', u.pathname + u.search + u.hash);
        } catch (err) {}
        return;
      }
      if (e.target.closest('.mast-title')) {
        document.documentElement.classList.toggle('title-right');
        return;
      }
      var openBtn = e.target.closest('[data-open-detail]');
      if (openBtn) {
        e.preventDefault();
        showDetail(openBtn.getAttribute('data-open-detail'), true);
        return;
      }
      var closeBtn = e.target.closest('[data-close-detail]');
      if (closeBtn) {
        e.preventDefault();
        showHome(closeBtn.getAttribute('data-close-detail'), true);
        return;
      }
      var homeBtn = e.target.closest('[data-home-link]');
      if (homeBtn) {
        e.preventDefault();
        savedHomeScroll = 0;
        showHome(null, true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // ESC ile detaydan bültene dön
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeDetailId) showHome(null, true);
    });

    // Dil geçişi (TR / EN anında geçiş + URL güncelleme)
    function applyLang(lang) {
      var isEn = lang === 'en';
      document.documentElement.classList.toggle('en', isEn);
      document.documentElement.lang = isEn ? 'en' : 'tr';
      document.title = isEn ? TITLE_EN : TITLE_TR;
      document.querySelectorAll('.tabs a.lang').forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('data-lang') === lang);
      });
      document.querySelectorAll('[data-title-tr]').forEach(function (el) {
        el.setAttribute('title', el.getAttribute(isEn ? 'data-title-en' : 'data-title-tr') || '');
      });
      document.querySelectorAll('[data-tr-href]').forEach(function (el) {
        el.setAttribute('href', el.getAttribute(isEn ? 'data-en-href' : 'data-tr-href') || '#');
      });
    }

    var initLang = document.documentElement.classList.contains('en') ? 'en' : 'tr';
    applyLang(initLang);

    // Stüdyo içi canlı yama API'si (file:// ve https:// dahil her ortamda postMessage ile sıfır yenileme)
    window.__kuisSyncView = function (opts) {
      var o = opts || {};
      if (typeof o.dark === 'boolean') document.documentElement.classList.toggle('light', !o.dark);
      if (typeof o.titleRight === 'boolean') document.documentElement.classList.toggle('title-right', o.titleRight);
      if (o.lang) applyLang(o.lang);
      if (o.detailId) showDetail(o.detailId, false, Boolean(o.keepScroll));
      else if (o.forceHome) showHome(o.anchorId || null, false, Boolean(o.keepScroll));
      else if (activeDetailId) showDetail(activeDetailId, false, true);
    };

    if (window.parent !== window) {
      window.addEventListener('message', function (ev) {
        var d = ev.data;
        if (!d || d.type !== 'kuis-live-patch') return;
        var prevY = window.scrollY || window.pageYOffset || 0;
        var wrap = document.querySelector('.wrap');
        if (wrap && typeof d.wrapHtml === 'string') wrap.innerHTML = d.wrapHtml;
        window.__kuisSyncView(d.sync || {});
        if (d.sync && d.sync.keepScroll) window.scrollTo(0, prevY);
      });
    }

    // Tarayıcı Geri/İleri & direkt URL (#oku=... veya #dark) yönetimi
    function syncFromLocation() {
      var h = location.hash || '';
      if (isDarkHash(h)) document.documentElement.classList.remove('light');
      var detailId = parseDetailFromHash(h);
      if (detailId) showDetail(detailId, false);
      else if (activeDetailId) showHome(null, false);
    }

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', function (e) {
      var oldDark = e.oldURL ? isDarkHash(new URL(e.oldURL).hash) : false;
      var newDark = e.newURL ? isDarkHash(new URL(e.newURL).hash) : isDarkHash(location.hash);
      if (oldDark !== newDark) {
        document.documentElement.classList.toggle('light', !newDark);
      }
      syncFromLocation();
    });

    syncFromLocation();
  })();
</script>
</body></html>`;
  }

  // EN alanı boş kalan ve otomatik çevrilemeyen Türkçe metinleri listeler (İngilizce sayfada Türkçe kalır)
  // Metin alanları: Türkçe harf varsa Türkçedir. İsim alanları (konuşmacı, alıntı sahibi): "Koç", "Gözde Ünal"
  // gibi özel isimler İngilizcede de aynı kalır; yalnızca küçük harfle başlayan Türkçe kelime varsa uyarılır.
  const TR_HARF = /[çğıöşüÇĞİÖŞÜ]/;
  const TR_KUCUK_KELIME = /(^|[\s(·,–-])[a-zçğıöşüâî]*[çğıöşü][a-zçğıöşüâî]*/;
  function findMissingEn(state) {
    if (state.showLangSwitch === false) return [];
    const out = [];
    const kontrol = (yer, tr, enEtkin, isimAlani) => {
      const t = String(tr || '').trim();
      const turkce = isimAlani ? TR_KUCUK_KELIME.test(t) : TR_HARF.test(t);
      if (t && turkce && String(enEtkin || '').trim() === t) out.push(yer);
    };
    const bos = v => String(v || '').trim();
    const cov = state.cover || {};
    if (cov.show !== false) {
      kontrol('Kapak · başlık', cov.titleTr, bos(cov.titleEn) || cov.titleTr);
      kontrol('Kapak · alt konular', cov.topicsTr, bos(cov.topicsEn) || cov.topicsTr);
    }
    (state.cards || []).forEach((c, i) => {
      const ad = `İçerik ${i + 1} (${bos(c.titleTr).slice(0, 40) || 'başlıksız'})`;
      kontrol(`${ad} · etiket`, c.tagTr, autoEnTag(c.tagTr, c.tagEn));
      kontrol(`${ad} · başlık`, c.titleTr, bos(c.titleEn) || c.titleTr);
      kontrol(`${ad} · özet`, c.summaryTr, bos(c.summaryEn) || c.summaryTr);
      kontrol(`${ad} · alıntı`, c.quoteTr, bos(c.quoteEn) || c.quoteTr);
      kontrol(`${ad} · alıntı sahibi`, c.quoteAuthorTr, bos(c.quoteAuthorEn) || c.quoteAuthorTr, true);
      kontrol(`${ad} · buton`, c.buttonTr, autoEnBtn(c.buttonTr, c.buttonEn));
      if (c.actionMode === 'detail') {
        kontrol(`${ad} · açılan sayfa metni`, c.fullContentTr, bos(c.fullContentEn) || c.fullContentTr);
        kontrol(`${ad} · yazar satırı`, c.authorMetaTr, bos(c.authorMetaEn) || c.authorMetaTr);
      }
    });
    if (state.showEvents !== false) (state.events || []).forEach((ev, i) => {
      const ad = `Etkinlik ${i + 1} (${bos(ev.titleTr).slice(0, 40) || 'başlıksız'})`;
      kontrol(`${ad} · başlık`, ev.titleTr, bos(ev.titleEn) || ev.titleTr);
      kontrol(`${ad} · alt satır`, ev.subtitleTr, bos(ev.subtitleEn) || ev.subtitleTr, true);
      kontrol(`${ad} · tür`, ev.kindTr, autoEnTag(ev.kindTr, ev.kindEn), true);
      kontrol(`${ad} · buton`, ev.buttonTr, autoEnBtn(ev.buttonTr, ev.buttonEn));
    });
    return out;
  }

  window.KUISGenerator = {
    MONTHS,
    generateNewsletterHTML,
    getMonthMeta,
    slugify,
    safeUrl,
    findMissingEn,
    renderRichBody
  };
})();
