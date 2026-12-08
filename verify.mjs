// Self-contained verification check for KUIS AI Newsletter Studio (node verify.mjs)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'assets-data.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'fonts-data.js'), 'utf8'), sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'generator.js'), 'utf8'), sandbox);

const { KUIS_ASSETS, KUISGenerator } = sandbox.window;
assert.ok(KUIS_ASSETS.kuisLogoNeg.startsWith('data:image/png;base64,'), 'Missing KUIS negative logo');
assert.ok(KUIS_ASSETS.kuLogoWhite.startsWith('data:image/png;base64,'), 'Missing KU white logo');

// Generate December 2026 sample newsletter with both Detail-view card and Direct-link card
const testState = {
  issueNumber: '16',
  monthMode: 'preset',
  monthId: '12',
  year: '2026',
  prevIssueUrl: 'https://ai.ku.edu.tr/media/newsletter/sayi-15.html',
  nextIssueUrl: '',
  archiveUrl: 'https://ai.ku.edu.tr/media/newsletter/',
  showLangSwitch: true,
  titlePosition: 'left',
  defaultTheme: 'light',
  cover: {
    show: true,
    image: KUIS_ASSETS.sampleCover,
    titleTr: 'Çok Modlu Akıl Yürütme ve Yeni Patent Başvurusu',
    titleEn: 'Multimodal Reasoning and New Patent Filing',
    topicsTr: 'Araştırma · Patent · Yeni Yayın · KUIS AI Talks',
    topicsEn: 'Research · Patent · New Paper · KUIS AI Talks',
    linkMode: 'detail',
    targetCardId: 'c1'
  },
  cards: [
    {
      id: 'c1',
      anchorId: 'arastirma',
      layout: 'side-left',
      tagTr: 'Araştırma',
      tagEn: 'Research',
      tagColor: 'red',
      image: KUIS_ASSETS.sampleNews1,
      titleTr: 'Büyük Dil Modellerinde Çok Modlu Akıl Yürütme',
      titleEn: 'Multimodal Reasoning in Large Language Models',
      summaryTr: 'Kısa kart özeti burada yer alır.',
      summaryEn: 'Short card summary goes here.',
      quoteTr: '“Denetlenebilir yapay zekâ adımları.”',
      quoteAuthorTr: 'Dr. Ad Soyad',
      buttonTr: 'Devamı →',
      buttonEn: 'Read more →',
      actionMode: 'detail',
      fullContentTr: 'İlk paragraf tam metni.\n\n## Teknik Katkılar\n\n- Madde bir\n- Madde iki',
      fullContentEn: 'First paragraph full text.\n\n## Technical Contributions\n\n- Item one\n- Item two',
      buttonUrl: 'https://ai.ku.edu.tr/research/',
      externalBtnTr: 'Araştırma Sayfası →',
      externalBtnEn: 'Research Page →'
    },
    {
      id: 'c2',
      anchorId: 'etkinlik-kayit',
      layout: 'side-right',
      tagTr: 'Etkinlik',
      tagEn: 'Event',
      tagColor: 'teal',
      image: KUIS_ASSETS.sampleNews4,
      titleTr: 'Doğrudan Kayıt Linkli Etkinlik Kartı',
      titleEn: 'Direct Registration Event Card',
      summaryTr: 'Bu kart doğrudan harici kayıt formuna yönlendirir.',
      summaryEn: 'This card redirects directly to external registration.',
      buttonTr: 'Kayıt →',
      buttonEn: 'Register →',
      actionMode: 'link',
      buttonUrl: 'https://ai.ku.edu.tr/events/register'
    }
  ],
  showEvents: true,
  events: [
    {
      id: 'e1',
      dateMode: 'dated',
      day: '18',
      monthId: '12',
      kindTr: 'KUIS AI Talks',
      titleTr: ' December Seminar',
      subtitleTr: 'Prof. Dr. Speaker · Koç University',
      buttonTr: 'Detay →',
      url: 'https://ai.ku.edu.tr/events/'
    }
  ],
  footer: {
    webUrl: 'https://ai.ku.edu.tr',
    email: 'ai-info@ku.edu.tr'
  }
};

const html = KUISGenerator.generateNewsletterHTML(testState, KUIS_ASSETS);

// Core structural & design-fidelity assertions
assert.ok(html.includes('SAYI 16'), 'Issue TR badge missing');
assert.ok(html.includes('ISSUE 16'), 'Issue EN badge missing');
assert.ok(html.includes('ARALIK 2026'), 'Month TR bar missing');
assert.ok(html.includes('DECEMBER 2026'), 'Month EN bar missing');
assert.ok(html.includes('data-open-detail="arastirma"'), 'Detail trigger missing on detail-mode card');
assert.ok(html.includes('data-detail-id="arastirma"'), 'Detail page section missing');
assert.ok(html.includes('<h3>Teknik Katkılar</h3>'), 'Rich subheading in detail prose missing');
assert.ok(html.includes('<li>Madde bir</li>'), 'Rich bullet list in detail prose missing');
assert.ok(html.includes('href="https://ai.ku.edu.tr/events/register" target="_blank"'), 'Direct redirect link card missing');
assert.ok(html.includes('syncDeviceMode'), 'Mobile/Desktop detection script missing');

// Verify zero base64 duplication in embedded #kuis-bulten-state
const stateMatch = html.match(/<script type="application\/json" id="kuis-bulten-state">([\s\S]*?)<\/script>/);
assert.ok(stateMatch, 'Embedded re-import state missing');
assert.ok(!stateMatch[1].includes('data:image/'), 'Embedded JSON must reference DOM assets instead of duplicating base64');
const parsedEmbedded = JSON.parse(stateMatch[1]);
assert.equal(parsedEmbedded.cover.image, '__DOM_ASSET__:cover');
assert.equal(parsedEmbedded.cards[0].image, '__DOM_ASSET__:card-0');

// Verify Lucide SVG icons replaced raw arrows
assert.ok(html.includes('class="ico-arr"'), 'Lucide arrow SVG missing');
assert.ok(html.includes('class="ico-chev"'), 'Lucide chevron SVG missing');

// Verify bi-monthly & cross-year periods
assert.equal(KUISGenerator.getMonthMeta({ monthMode: 'preset', monthId: '11-12', year: '2026' }).trBar, 'KASIM – ARALIK 2026');
assert.equal(KUISGenerator.getMonthMeta({ monthMode: 'preset', monthId: '12-01', year: '2026' }).trBar, 'ARALIK 2026 – OCAK 2027');
assert.equal(KUISGenerator.getMonthMeta({ monthMode: 'preset', monthId: '12-01', year: '2026' }).enBar, 'DECEMBER 2026 – JANUARY 2027');

// Verify safeUrl normalization & XSS guard
assert.equal(KUISGenerator.safeUrl('ai.ku.edu.tr/events'), 'https://ai.ku.edu.tr/events');
assert.equal(KUISGenerator.safeUrl('javascript:alert(1)'), '#');

// Verify visibility toggles omit disabled UI elements cleanly
const minimalHtml = KUISGenerator.generateNewsletterHTML({
  ...testState,
  showIssueBadge: false,
  showLangSwitch: false,
  showToc: false,
  showUnsubscribe: false,
  showRelatedInDetail: false
}, KUIS_ASSETS);
assert.ok(!minimalHtml.includes('Abonelikten çık'), 'Unsubscribe should be hidden when disabled');
assert.ok(!minimalHtml.includes('class="toc"'), 'TOC should be hidden when disabled');
assert.ok(!minimalHtml.includes('class="detail-related"'), 'Related stories should be hidden when disabled');

// Font gömülü olmalı: çıktıda Google Fonts'a (dış bağımlılık) istek kalmamalı
assert.ok(html.includes("font-family:'Poppins'") && html.includes('data:font/woff2;base64,'), 'Poppins font must be embedded');
assert.ok(!html.includes('fonts.googleapis.com'), 'Output must not depend on Google Fonts');
const extUrls = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)["']/g)].map(m => m[1])
  .filter(u => /\.(css|js|woff2?|ttf)(\?|$)/i.test(u));
assert.deepEqual(extUrls, [], 'No external CSS/JS/font resources allowed: ' + extUrls.join(', '));

// Eksik İngilizce kontrolü: EN boş + Türkçe karakter = uyarı; otomatik çevrilen etiket/buton = uyarı yok
const missing = KUISGenerator.findMissingEn(testState);
// Örnekte yalnızca alıntının İngilizcesi gerçekten eksik; "Prof. Dr. Speaker · Koç University" özel isim, uyarılmamalı
assert.equal(missing.length, 1, 'Only the untranslated quote should be flagged: ' + missing.join(' | '));
assert.ok(missing[0].endsWith('alıntı'), 'Untranslated quote must be flagged');
assert.equal(KUISGenerator.findMissingEn({ ...testState, events: [{ ...testState.events[0], subtitleTr: 'Tarih yakında duyurulacak' }] }).filter(x => x.startsWith('Etkinlik')).length, 1, 'Turkish subtitle must be flagged');
const trOnly = { ...testState, cards: [{ ...testState.cards[1], titleEn: '', summaryEn: '', tagEn: '', buttonEn: '' }], events: [] };
const m2 = KUISGenerator.findMissingEn(trOnly);
assert.ok(m2.some(x => x.endsWith('başlık')), 'Missing EN title must be flagged');
assert.ok(m2.some(x => x.endsWith('özet')), 'Missing EN summary must be flagged');
assert.ok(!m2.some(x => x.endsWith('etiket')), '"Etkinlik" tag auto-translates, must not be flagged');
assert.ok(!m2.some(x => x.endsWith('buton')), '"Kayıt →" auto-translates, must not be flagged');
assert.equal(KUISGenerator.findMissingEn({ ...trOnly, showLangSwitch: false }).length, 0, 'No EN check when TR/EN switch is off');

// Stüdyo önizlemesi EN açılabilmeli; indirilen dosya varsayılan olarak TR açılmalı
const enPreview = KUISGenerator.generateNewsletterHTML(testState, KUIS_ASSETS, { previewLang: 'en' });
assert.ok(enPreview.includes("qs.get('lang') === 'en' || true"), 'EN preview must force English');
assert.ok(html.includes("qs.get('lang') === 'en')") && !html.includes("|| true)"), 'Exported HTML must not force English');

// "Bu sayıda": etkinlik bandı varsa yalnızca "Etkinlikler" (Etkinlik etiketli kart ayrıca listelenmez)
const tocHtml = (html.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [''])[0];
assert.ok(tocHtml.includes('href="#etkinlikler"'), 'TOC must link to the events band');
assert.ok(!tocHtml.includes('href="#etkinlik-kayit"'), 'Event-tagged card must not be listed separately in TOC');
const noBand = KUISGenerator.generateNewsletterHTML({ ...testState, showEvents: false }, KUIS_ASSETS);
const tocNoBand = (noBand.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [''])[0];
assert.ok(tocNoBand.includes('href="#etkinlik-kayit"'), 'Without the band, the event card should stay in TOC');

// Görsel odak noktası (object-position) ve grafik sığdırma (fit-contain) kontrolleri
const framedHtml = KUISGenerator.generateNewsletterHTML({
  ...testState,
  cover: { ...testState.cover, imgPos: 'top', imgFit: 'cover' },
  cards: [{ ...testState.cards[0], imgFit: 'contain' }]
}, KUIS_ASSETS);
assert.ok(framedHtml.includes('object-position:center 20%'), 'Top focal point must set object-position');
assert.ok(framedHtml.includes('class="media fit-contain"') && framedHtml.includes('object-fit:contain'), 'Contain mode must apply fit-contain class and object-fit:contain');

// Tek başına bağlantısız kapak modu (linkMode: 'none')
const standaloneCoverHtml = KUISGenerator.generateNewsletterHTML({
  ...testState,
  cover: { ...testState.cover, linkMode: 'none' }
}, KUIS_ASSETS);
const coverFig = (standaloneCoverHtml.match(/<figure class="cover[\s\S]*?<\/figure>/) || [''])[0];
assert.ok(coverFig.includes('<h1>') && !coverFig.includes('<h1><a '), 'Standalone cover must render plain h1 without link');

// Edge case: XSS / </script> kaçışı ve boş linkli kartta kırık # buton çıkmaması
const edgeHtml = KUISGenerator.generateNewsletterHTML({
  ...testState,
  issueNumber: '99</script><script>alert(1)</script>',
  cards: [{ ...testState.cards[1], actionMode: 'link', buttonUrl: '' }]
}, KUIS_ASSETS);
assert.ok(!edgeHtml.includes('<script>alert(1)</script>'), 'Inline script strings must escape </script>');
assert.ok(!edgeHtml.includes('class="more" href="#"'), 'Link-mode card with empty URL must not render dead # button');

// Zengin metin (kalın, italik, sıralı liste, alıntı) + metin içi boyutlandırılabilir görsel kontrolü
const richHtml = KUISGenerator.generateNewsletterHTML({
  ...testState,
  cards: [{
    ...testState.cards[0],
    fullContentTr: 'Bu **kalın** ve *italik* metindir.\n\n1. Adım bir\n2. Adım iki\n\n> Metin içi alıntı.\n\n[[GÖRSEL:1]]',
    inlineImages: [{ id: 'i1', src: KUIS_ASSETS.sampleNews2, width: 'medium', align: 'left', caption: 'Şekil 1: Mimari' }]
  }]
}, KUIS_ASSETS);
assert.ok(richHtml.includes('<strong>kalın</strong>') && richHtml.includes('<em>italik</em>'), 'Bold and italic formatting missing');
assert.ok(richHtml.includes('<ol><li>Adım bir</li><li>Adım iki</li></ol>'), 'Ordered list missing');
assert.ok(richHtml.includes('detail-figure fig-w-medium fig-a-left'), 'Inline figure size/align classes missing');
assert.ok(richHtml.includes('data-asset-key="card-inline-0-0"') && richHtml.includes('__DOM_ASSET__:card-inline-0-0'), 'Inline image must deduplicate in embedded state');

console.log('✓ All generator assertions passed! Output size:', Math.round(Buffer.byteLength(html) / 1024), 'KB');
