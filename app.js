// KUIS AI Newsletter Studio — Minimal, distraction-free UX with 100% full capability
(function () {
  const SCHEMA_VERSION = 2;
  const STORAGE_KEY = 'kuis_ai_newsletter_studio_v1';
  const IDB_NAME = 'kuis_newsletter_studio_db';
  const IDB_STORE = 'drafts';
  const IDB_KEY = 'current';
  const CURRENT_YEAR = String(new Date().getFullYear());
  const A = window.KUIS_ASSETS || {};
  const { MONTHS, generateNewsletterHTML, getMonthMeta, slugify } = window.KUISGenerator;

  // Lucide Icons (MIT open-source, clean stroke-width 2.25)
  const ICO = {
    arrowLeft: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowRight: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronLeft: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    arrowUp: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    arrowDown: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    x: '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  function createDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      issueNumber: '15',
      monthMode: 'preset',
      monthId: '11-12',
      year: CURRENT_YEAR,
      customPeriodTr: '',
      customPeriodEn: '',
      prevIssueUrl: 'https://ai.ku.edu.tr/media/newsletter/',
      nextIssueUrl: '',
      archiveUrl: 'https://ai.ku.edu.tr/media/newsletter/',
      showIssueBadge: true,
      showLangSwitch: true,
      showMonthNav: true,
      showArchiveLink: true,
      showToc: true,
      showSocial: true,
      showFooterArchive: true,
      showUnsubscribe: true,
      showRelatedInDetail: true,
      titlePosition: 'left',
      defaultTheme: 'light',

      cover: {
        show: true,
        image: A.sampleCover || '',
        titleTr: 'Büyük Dil Modellerinde Çok Modlu Akıl Yürütme Mimarisi',
        titleEn: 'Multimodal Reasoning Architecture in Large Language Models',
        topicsTr: 'Büyük Dil Modelleri · Konferans Sunumu · Yeni Yayın · Bilim Söyleşisi',
        topicsEn: 'Large Language Models · Conference Talk · New Paper · Science Talk',
        altTr: 'Örnek kapak görseli',
        credit: '',
        linkMode: 'detail',
        targetCardId: 'c1',
        customUrl: ''
      },

      cards: [
        {
          id: 'c1',
          anchorId: 'arastirma',
          layout: 'side-left',
          tagTr: 'Araştırma',
          tagEn: 'Research',
          tagColor: 'red',
          image: A.sampleNews1 || '',
          detailImage: '',
          altTr: 'Örnek görsel: yapay zekâ araştırması',
          credit: '',
          titleTr: 'Büyük Dil Modellerinde Çok Modlu Akıl Yürütme Üzerine Yeni Yaklaşım',
          titleEn: 'A Novel Multimodal Reasoning Approach in Large Language Models',
          summaryTr: 'Merkez araştırmacılarımız, karmaşık görsel ve metinsel verileri eşzamanlı işleyen yeni nesil bir akıl yürütme mimarisi geliştirdi. Geliştirilen yaklaşım, çıkarım doğruluğu ve model güvenilirliğinde literatürün ötesine geçen sonuçlar ortaya koyuyor.',
          summaryEn: 'Our researchers developed a next-generation multimodal reasoning architecture that simultaneously processes visual and textual data, achieving results beyond current literature in inference accuracy and reliability.',
          quoteTr: '“Geliştirdiğimiz mimari, modellerin karmaşık senaryolardaki karar alma adımlarını çok daha şeffaf ve denetlenebilir kılıyor.”',
          quoteEn: '“The architecture we developed makes the decision-making steps of models in complex scenarios much more transparent and verifiable.”',
          quoteAuthorTr: 'Dr. Ad Soyad, Baş Araştırmacı',
          quoteAuthorEn: 'Dr. Name Surname, Lead Researcher',
          citationTr: '',
          citationEn: '',
          citationVenueTr: '',
          citationVenueEn: '',
          citationYear: '',
          authorMetaTr: 'KUIS AI Araştırma Ekibi',
          authorMetaEn: 'KUIS AI Research Team',
          buttonTr: 'Devamı →',
          buttonEn: 'Read more →',
          actionMode: 'detail',
          fullContentTr: 'Koç Üniversitesi İş Bankası Yapay Zekâ Araştırma Merkezi (KUIS AI) bünyesinde yürütülen çalışmada, büyük dil modellerinin görsel ve metinsel bağlamları aynı anda muhakeme edebilmesini sağlayan yeni bir çok modlu mimari geliştirildi.\n\n## Şeffaf ve Denetlenebilir Çıkarım Adımları\n\nMevcut çok modlu modeller genellikle nihai yanıtı tek aşamada üretirken ara akıl yürütme adımlarını gizli tutar. Yeni yaklaşım, görsel kanıt bölgeleri ile metinsel çıkarım zincirlerini eşleştirerek her karar adımının doğrulanabilmesini sağlıyor.\n\n- Karmaşık bilimsel grafik ve tablo okuma testlerinde yüksek doğruluk artışı sağlandı.\n- Halüsinasyon oranlarında standart kıyaslama veri setlerinde belirgin düşüş gözlemlendi.\n- Açık kaynak model ağırlıkları ve değerlendirme kodu araştırma topluluğuyla paylaşıldı.',
          fullContentEn: 'Developed at the Koç University İş Bank Artificial Intelligence Research Center (KUIS AI), this study introduces a multimodal reasoning architecture enabling large language models to jointly reason over visual and textual contexts.\n\n## Transparent and Verifiable Inference Steps\n\nWhile existing multimodal models typically generate final answers in an opaque pass, the proposed method aligns visual evidence regions with structured reasoning chains so each decision step can be audited.\n\n- Achieved significant accuracy gains on scientific chart and document reasoning benchmarks.\n- Substantially reduced hallucination rates across standard evaluation suites.\n- Released open-source model weights and evaluation scripts for the research community.',
          buttonUrl: 'https://ai.ku.edu.tr/research/',
          externalBtnTr: 'Araştırma Sayfasını İncele →',
          externalBtnEn: 'Visit Research Page →'
        },
        {
          id: 'c2',
          anchorId: 'konferans',
          layout: 'side-right',
          tagTr: 'Konferans',
          tagEn: 'Conference',
          tagColor: 'red',
          image: A.sampleNews2 || '',
          detailImage: '',
          altTr: 'Örnek görsel: konferans sunumu',
          credit: '',
          titleTr: 'Uluslararası Yapay Zekâ Konferansı’nda Poster ve Bildiri Sunumu',
          titleEn: 'Poster and Paper Presentation at International AI Conference',
          summaryTr: 'Araştırma grubumuz, otonom algılama ve pekiştirmeli öğrenme alanındaki en son bulgularını Avrupa’da düzenlenen uluslararası yapay zekâ konferansında poster ve sözlü bildiri olarak sundu. Sunumlarda, gerçek zamanlı karar alma süreçlerinde model belirsizliğini azaltan yeni yöntemler ve açık kaynak kıyaslama sonuçları uluslararası araştırmacılarla paylaşıldı.',
          summaryEn: 'Our research group presented its latest findings on autonomous perception and reinforcement learning as poster and oral presentations at an international AI conference in Europe. The sessions shared new methods reducing model uncertainty in real-time decision making along with open-source benchmark results.',
          quoteTr: '',
          quoteEn: '',
          quoteAuthorTr: '',
          quoteAuthorEn: '',
          citationTr: '',
          citationEn: '',
          citationVenueTr: '',
          citationVenueEn: '',
          citationYear: '',
          authorMetaTr: '',
          authorMetaEn: '',
          buttonTr: 'Devamı →',
          buttonEn: 'Read more →',
          actionMode: 'detail',
          fullContentTr: 'Merkezimiz araştırmacıları ve lisansüstü öğrencileri, otonom sistemlerde algılama ve güvenli pekiştirmeli öğrenme üzerine yürüttükleri çalışmaları uluslararası yapay zekâ konferansında hem sözlü bildiri hem de poster oturumlarında sundu.\n\n## Öne Çıkan Bulgular\n\nGerçek dünya ortamlarında sensör gürültüsü ve dağılım kayması altında güvenli karar alma problemini ele alan ekip, belirsizlik tahminini doğrudan politika öğrenme döngüsüne entegre eden yeni bir algoritma tanıttı.\n\nOturum sonrasında uluslararası araştırma gruplarıyla ortak veri seti ve açık kaynak kıyaslama protokolleri üzerine yeni iş birliği görüşmeleri gerçekleştirildi.',
          fullContentEn: 'Researchers and graduate students from our center presented their latest work on autonomous perception and safe reinforcement learning in both oral and poster sessions at the international AI conference.\n\n## Key Highlights\n\nAddressing reliable decision-making under sensor noise and distribution shift, the team introduced a novel algorithm integrating uncertainty estimation directly into the policy learning loop.\n\nFollowing the sessions, new collaboration discussions were initiated with international labs around shared datasets and open-source benchmark protocols.',
          buttonUrl: 'https://ai.ku.edu.tr/',
          externalBtnTr: 'Bildiri Detayları →',
          externalBtnEn: 'Presentation Details →'
        },
        {
          id: 'c3',
          anchorId: 'yayin',
          layout: 'pair',
          tagTr: 'Yayın',
          tagEn: 'Publication',
          tagColor: 'blue',
          image: A.sampleNews3 || '',
          detailImage: '',
          altTr: 'Örnek görsel: yayın haberi',
          credit: '',
          titleTr: 'Örnek Makale: Veri Toplama Yöntemleri Üzerine Bir İnceleme',
          titleEn: 'Sample Paper: A Review of Data Collection Methods',
          summaryTr: 'Makale, yapay zekâ çalışmalarında kullanılan veri toplama yöntemlerini karşılaştırıyor ve yaygın yaklaşımların güçlü ve zayıf yönlerini ortaya koyuyor.',
          summaryEn: 'The paper compares the data collection methods used in AI research and sets out the strengths and weaknesses of common approaches.',
          quoteTr: '',
          quoteEn: '',
          quoteAuthorTr: '',
          quoteAuthorEn: '',
          citationTr: 'Ad Soyad, Ad Soyad, Ad Soyad',
          citationEn: 'Name Surname, Name Surname, Name Surname',
          citationVenueTr: 'Dergi Adı',
          citationVenueEn: 'Journal Name',
          citationYear: '2026',
          authorMetaTr: '',
          authorMetaEn: '',
          buttonTr: 'Makale →',
          buttonEn: 'Paper →',
          actionMode: 'detail',
          fullContentTr: 'Yeni yayımlanan kapsamlı inceleme makalemiz, modern yapay zekâ ve makine öğrenmesi araştırmalarında kullanılan veri toplama, etiketleme ve kalite doğrulama süreçlerini sistematik biçimde karşılaştırıyor.\n\nÇalışmada sentetik veri üretimi, insan-döngüde (human-in-the-loop) etiketleme ve zayıf denetimli öğrenme yaklaşımlarının ölçeklenebilirlik, yanlılık ve maliyet açısından güçlü ve zayıf yönleri analiz ediliyor.',
          fullContentEn: 'Our newly published survey systematically compares data collection, annotation, and quality verification pipelines used in modern artificial intelligence and machine learning research.\n\nThe paper analyzes the strengths and limitations of synthetic data generation, human-in-the-loop curation, and weakly supervised approaches across scalability, bias, and cost dimensions.',
          buttonUrl: 'https://ai.ku.edu.tr/publications/',
          externalBtnTr: 'Makaleyi Oku (PDF / DOI) →',
          externalBtnEn: 'Read Full Paper (PDF / DOI) →'
        },
        {
          id: 'c4',
          anchorId: 'etkinlik',
          layout: 'pair',
          tagTr: 'Etkinlik',
          tagEn: 'Event',
          tagColor: 'teal',
          image: A.sampleNews4 || '',
          detailImage: '',
          altTr: 'Örnek görsel: etkinlik haberi',
          credit: '',
          titleTr: 'Herkes için Bilim: Yapay Zekâ Söyleşileri',
          titleEn: 'Science for All: AI Talks',
          summaryTr: 'Yapay zekâ araştırmalarını geniş kitlelere anlatan söyleşi serisi üçüncü oturumuyla devam etti. Akademi ve sektörden katılımcıları buluşturan bir sonraki oturumun tarihi yakında duyurulacak.',
          summaryEn: 'The talk series bringing AI research to a wider audience continued with its third session. The date of the next session, bringing together participants from academia and industry, will be announced soon.',
          quoteTr: '',
          quoteEn: '',
          quoteAuthorTr: '',
          quoteAuthorEn: '',
          citationTr: '',
          citationEn: '',
          citationVenueTr: '',
          citationVenueEn: '',
          citationYear: '',
          authorMetaTr: '',
          authorMetaEn: '',
          buttonTr: 'Kayıt →',
          buttonEn: 'Register →',
          actionMode: 'detail',
          fullContentTr: 'KUIS AI tarafından düzenlenen "Herkes için Bilim: Yapay Zekâ Söyleşileri" serisi, güncel yapay zekâ araştırmalarını herkes için anlaşılır bir dille toplumla buluşturmaya devam ediyor.\n\nÜçüncü oturumda üretken yapay zekâ modellerinin sağlık, eğitim ve günlük yaşam üzerindeki etkileri ele alındı. Akademi, endüstri ve öğrencilerden yoğun ilgi gören serinin dördüncü oturum takvimi ve kayıt bağlantısı yakında paylaşılacak.',
          fullContentEn: 'Organized by KUIS AI, the "Science for All: AI Talks" series continues to bring cutting-edge AI research to a broad public audience in an accessible format.\n\nThe third session explored the impact of generative AI across healthcare, education, and everyday life. Registration details for the upcoming fourth session will be announced soon.',
          buttonUrl: 'https://ai.ku.edu.tr/events/',
          externalBtnTr: 'Etkinlik & Kayıt Sayfası →',
          externalBtnEn: 'Event & Registration Page →'
        }
      ],

      showEvents: true,
      eventsHeadingTr: 'Yaklaşan etkinlikler',
      eventsHeadingEn: 'Upcoming events',
      allEventsBtnTr: 'Tüm etkinlikler',
      allEventsBtnEn: 'All events',
      allEventsUrl: 'https://ai.ku.edu.tr/events/',
      allEventsUrlEn: 'https://ai.ku.edu.tr/en/events/',
      events: [
        {
          id: 'e1',
          dateMode: 'dated',
          day: '05',
          monthId: '12',
          tbaLabelTr: 'YAKINDA',
          tbaLabelEn: 'SOON',
          kindTr: 'KUIS AI Talks',
          kindEn: 'KUIS AI Talks',
          titleTr: 'Sample Talk: Evaluating Multilingual Models',
          titleEn: 'Sample Talk: Evaluating Multilingual Models',
          subtitleTr: 'Speaker Name · University Name',
          subtitleEn: 'Speaker Name · University Name',
          buttonTr: 'Detay →',
          buttonEn: 'Details →',
          url: 'https://ai.ku.edu.tr/events/'
        },
        {
          id: 'e2',
          dateMode: 'dated',
          day: '13',
          monthId: '12',
          tbaLabelTr: 'YAKINDA',
          tbaLabelEn: 'SOON',
          kindTr: 'KUIS AI Talks',
          kindEn: 'KUIS AI Talks',
          titleTr: 'Sample Talk: From AI Research to Products',
          titleEn: 'Sample Talk: From AI Research to Products',
          subtitleTr: 'Speaker Name · University Name',
          subtitleEn: 'Speaker Name · University Name',
          buttonTr: 'Detay →',
          buttonEn: 'Details →',
          url: 'https://ai.ku.edu.tr/events/'
        },
        {
          id: 'e3',
          dateMode: 'tba',
          day: '—',
          dayText: '—',
          monthId: '12',
          tbaLabelTr: 'YAKINDA',
          tbaLabelEn: 'SOON',
          kindTr: 'Söyleşi',
          kindEn: 'Talk series',
          titleTr: 'Herkes için Bilim: Yapay Zekâ Söyleşileri · 4. oturum',
          titleEn: 'Science for All: AI Talks · Session 4',
          subtitleTr: 'Tarih yakında duyurulacak',
          subtitleEn: 'Date to be announced',
          buttonTr: 'Kayıt →',
          buttonEn: 'Register →',
          url: 'https://ai.ku.edu.tr/events/'
        }
      ],

      footer: {
        webUrl: 'https://ai.ku.edu.tr',
        email: 'ai-info@ku.edu.tr',
        linkedinUrl: 'https://tr.linkedin.com/school/kocuniversity/',
        xUrl: 'https://twitter.com/kocuniversity',
        instagramUrl: 'https://www.instagram.com/kocuniversity/',
        unsubscribeUrl: 'mailto:ai-info@ku.edu.tr?subject=Abonelikten%20%C3%A7%C4%B1k'
      }
    };
  }

  // Şema göçü ve normalizasyon: 2026'da üretilen eski .html/.json dosyaları yıllar sonra da sorunsuz açılır
  function normalizeState(raw) {
    const def = createDefaultState();
    const src = (raw && typeof raw === 'object') ? raw : {};
    return {
      ...def,
      ...src,
      schemaVersion: SCHEMA_VERSION,
      defaultTheme: 'light',
      cover: { ...def.cover, ...(src.cover && typeof src.cover === 'object' ? src.cover : {}) },
      cards: Array.isArray(src.cards) ? src.cards : def.cards,
      events: Array.isArray(src.events) ? src.events : def.events,
      footer: { ...def.footer, ...(src.footer && typeof src.footer === 'object' ? src.footer : {}) }
    };
  }

  // IndexedDB kalıcı depolama (localStorage'ın 5 MB sınırına takılmadan onlarca görselli taslakları güvenle saklar)
  function openDraftDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { reject(new Error('no-idb')); return; }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbLoadDraft() {
    try {
      const db = await openDraftDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (e) { return null; }
  }

  async function idbSaveDraft(data) {
    try {
      const db = await openDraftDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(data, IDB_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      return true;
    } catch (e) { return false; }
  }

  // Geri Al (Undo) yığını — yanlışlıkla silinen kart/etkinlik veya sıfırlamalar tek tıkla kurtarılır
  const undoStack = [];
  function pushUndoSnapshot() {
    try {
      undoStack.push(JSON.stringify(state));
      if (undoStack.length > 25) undoStack.shift();
      syncUndoButton();
    } catch (e) {}
  }

  function syncUndoButton() {
    const btn = document.getElementById('btn-undo');
    if (btn) btn.hidden = undoStack.length === 0;
  }

  function performUndo() {
    if (!undoStack.length) return;
    try {
      state = normalizeState(JSON.parse(undoStack.pop()));
      activeCardId = null;
      cardSubTab = 'card';
      activeEventId = null;
      previewDetailSlug = null;
      syncUndoButton();
      onDataChanged(true, { forceHome: true });
    } catch (e) {}
  }

  let state = loadSavedState() || createDefaultState();
  let lang = 'tr';             // single unified TR / EN toggle
  let activeTab = 'issue';
  let activeCardId = null;     // null = clean list view; string = focused single-card editor
  let cardSubTab = 'card';     // 'card' (Bülten Kartı) | 'page' (Açılan Sayfa)
  let activeEventId = null;    // null = clean list view; string = focused single-event editor
  let openAddons = {};         // per-card toggled addon chips: { quote, cite, link, btn, meta, urlInput }
  let imgWarnings = {};        // { cover: '...', [cardId]: '...' } quiet low-res notices
  let showCoverUrlInput = false;
  let previewDevice = 'desktop';
  let previewDetailSlug = null;

  const logoEl = document.getElementById('studio-logo');
  if (logoEl && A.kuisLogoNeg) logoEl.src = A.kuisLogoNeg;

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.cards)) return normalizeState(parsed);
    } catch (e) {}
    return null;
  }

  let saveTimer = null;
  let hasUnsaved = false;
  function scheduleSave() {
    hasUnsaved = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      const ok = await idbSaveDraft(state);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {
        if (ok) { try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} }
      }
      hasUnsaved = false;
    }, 300);
  }
  window.addEventListener('beforeunload', () => {
    if (hasUnsaved) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }
  });

  let previewTimer = null;
  function schedulePreview(immediate, navOpts) {
    clearTimeout(previewTimer);
    if (immediate) updatePreview(navOpts);
    else previewTimer = setTimeout(() => updatePreview(navOpts), 120);
  }

  function escAttr(v) {
    return String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Akıllı görsel optimizasyonu: genişlik/yükseklik sınırı, şeffaf PNG'de beyaz zemin, hedef boyut bütçesi ve düşük çözünürlük kontrolü
  function compressImageFile(file, opts) {
    const { maxWidth = 1200, maxHeight = 900, targetMaxKB = 180, minWarnWidth = 400 } =
      typeof opts === 'object' ? opts : { maxWidth: opts || 1200 };

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Dosya okunamadı'));
      reader.onload = () => {
        const dataUrl = reader.result;
        if (file.type === 'image/svg+xml') {
          resolve({ dataUrl, lowResWarn: '' });
          return;
        }
        const img = new Image();
        img.onerror = () => resolve({ dataUrl, lowResWarn: '' });
        img.onload = () => {
          const origW = img.naturalWidth || img.width;
          const origH = img.naturalHeight || img.height;
          const lowResWarn = origW < minWarnWidth
            ? `Düşük çözünürlük (${origW}×${origH} px) — ekranda bulanık görünebilir.`
            : '';

          let w = origW, h = origH;
          const ratio = Math.min(1, maxWidth / w, maxHeight / h);
          w = Math.max(1, Math.round(w * ratio));
          h = Math.max(1, Math.round(h * ratio));

          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');

          const isPng = file.type === 'image/png';
          if (isPng && w * h < 420000) {
            ctx.drawImage(img, 0, 0, w, h);
            const pngUrl = canvas.toDataURL('image/png');
            if (Math.round(pngUrl.length * 0.75 / 1024) <= targetMaxKB * 1.4) {
              resolve({ dataUrl: pngUrl, lowResWarn });
              return;
            }
          }

          // JPEG'e çevirirken şeffaf alanlar siyah olmasın diye beyaz zemin doldur
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);

          let out = canvas.toDataURL('image/jpeg', 0.85);
          for (const q of [0.78, 0.70, 0.62]) {
            if (Math.round(out.length * 0.75 / 1024) <= targetMaxKB) break;
            out = canvas.toDataURL('image/jpeg', q);
          }
          resolve({ dataUrl: out, lowResWarn });
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderImgFrameBar(prefix, pos, fit) {
    const p = pos || 'center';
    const f = fit || 'cover';
    return `
      <div class="img-frame-bar">
        <div class="mini-seg" title="Kadraj odağı (portre ve grup fotoğrafları için)">
          <button type="button" class="${p === 'top' ? 'active' : ''}" data-${prefix}-pos="top">Üst</button>
          <button type="button" class="${p === 'center' ? 'active' : ''}" data-${prefix}-pos="center">Orta</button>
          <button type="button" class="${p === 'bottom' ? 'active' : ''}" data-${prefix}-pos="bottom">Alt</button>
        </div>
        <div class="mini-seg" title="Fotoğraflar için Doldur, grafik/şekiller için Sığdır">
          <button type="button" class="${f === 'cover' ? 'active' : ''}" data-${prefix}-fit="cover">Doldur</button>
          <button type="button" class="${f === 'contain' ? 'active' : ''}" data-${prefix}-fit="contain">Sığdır</button>
        </div>
      </div>`;
  }

  function computeCardSlugById(cardId) {
    const used = new Set(['etkinlikler']);
    for (let i = 0; i < state.cards.length; i++) {
      const c = state.cards[i];
      let base = slugify(c.anchorId || c.tagTr || c.titleTr, `haber-${i + 1}`);
      let uid = base;
      let n = 2;
      while (used.has(uid)) uid = `${base}-${n++}`;
      used.add(uid);
      if (c.id === cardId) return uid;
    }
    return null;
  }

  // Proportional scaling of the true 9:19.5 phone chassis (414 × 888) so it ALWAYS keeps authentic phone proportions
  function fitPhoneToStage() {
    const stage = document.getElementById('preview-stage');
    const phone = document.getElementById('phone-device');
    if (!stage || !phone || previewDevice !== 'mobile') return;
    const availW = Math.max(260, stage.clientWidth - 24);
    const availH = Math.max(360, stage.clientHeight - 20);
    const scale = Math.min(1, availW / 414, availH / 888);
    phone.style.setProperty('--phone-scale', scale.toFixed(4));
  }
  window.addEventListener('resize', fitPhoneToStage);
  if (window.ResizeObserver) {
    const st = document.getElementById('preview-stage');
    if (st) new ResizeObserver(fitPhoneToStage).observe(st);
  }

  const loadedBlobUrls = new WeakMap();
  const frameReady = new WeakSet();
  const frameOpenDetail = new WeakMap();
  let lastSyncedDetailSlug = null;

  // Önizleme içinde kullanıcı doğrudan bir haber sayfasına tıkladıysa veya "Bültene dön" dediyse senkronize et
  window.addEventListener('message', ev => {
    if (!ev.data || ev.data.type !== 'kuis-preview-state') return;
    ['preview-frame-desktop', 'preview-frame-mobile'].forEach(id => {
      const fr = document.getElementById(id);
      if (fr && fr.contentWindow === ev.source) {
        frameOpenDetail.set(fr, ev.data.detailId || null);
      }
    });
    if (ev.data.fromUser && !ev.data.detailId) {
      previewDetailSlug = null;
      if (cardSubTab === 'page') {
        cardSubTab = 'card';
        renderCardsPanel();
      }
    }
  });

  // Sıfır yenileme / sıfır kaydırma atlaması: ilk yüklemeden sonra postMessage ile yerinde DOM güncellenir (file:// + https:// uyumlu)
  function updatePreview(navOpts) {
    const opts = navOpts || {};
    const html = generateNewsletterHTML(state, A, { previewLang: lang });
    const useMobFrame = previewDevice === 'mobile' && window.innerWidth > 860;
    const frame = document.getElementById(useMobFrame ? 'preview-frame-mobile' : 'preview-frame-desktop');
    if (!frame) return;

    const activePageCard = (activeTab === 'cards' && activeCardId && cardSubTab === 'page')
      ? state.cards.find(x => x.id === activeCardId && x.actionMode !== 'link')
      : null;
    const liveDetailSlug = activePageCard ? computeCardSlugById(activePageCard.id) : previewDetailSlug;

    // 1. Iframe zaten yüklüyse, sayfayı yeniden yüklemeden postMessage ile yerinde güncelle
    if (frameReady.has(frame) && frame.contentWindow) {
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const nextWrap = parsed.querySelector('.wrap');
      if (nextWrap) {
        const openInFrame = frameOpenDetail.get(frame) || null;
        const targetDetail = liveDetailSlug || (opts.forceHome ? null : openInFrame);
        const switchedDetail = targetDetail !== lastSyncedDetailSlug;
        lastSyncedDetailSlug = targetDetail;

        frame.contentWindow.postMessage({
          type: 'kuis-live-patch',
          wrapHtml: nextWrap.innerHTML,
          sync: {
            dark: false,
            titleRight: state.titlePosition === 'right',
            lang,
            detailId: targetDetail || null,
            forceHome: !targetDetail,
            anchorId: opts.scrollToAnchor || null,
            keepScroll: !switchedDetail && !opts.scrollToAnchor
          }
        }, '*');
        return;
      }
    }

    // 2. İlk yükleme (her frame için yalnızca 1 kez çalışır)
    let hash = '';
    if (liveDetailSlug) hash = `#oku=${liveDetailSlug}`;
    else if (opts.scrollToAnchor) hash = `#${opts.scrollToAnchor}`;
    lastSyncedDetailSlug = liveDetailSlug;

    const oldUrl = loadedBlobUrls.get(frame);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    const newUrl = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    loadedBlobUrls.set(frame, newUrl);
    frame.onload = () => { frameReady.add(frame); };
    frame.src = newUrl + hash;
  }

  function onDataChanged(reRender, navOpts) {
    scheduleSave();
    if (reRender) renderAllPanels();
    schedulePreview(Boolean(reRender), navOpts);
  }

  // ---------------- TAB 1: KAPAK (SAYI & KAPAK) ----------------
  function renderIssuePanel() {
    const host = document.getElementById('panel-issue');
    const isEn = lang === 'en';
    const cov = state.cover;

    const periodVal = state.monthMode === 'custom' ? 'custom' : state.monthId;
    const renderOpts = grp => MONTHS.filter(m => m.group === grp).map(m =>
      `<option value="${m.id}"${periodVal === m.id ? ' selected' : ''}>${isEn ? m.en : m.tr}</option>`
    ).join('');
    const monthOptions =
      `<optgroup label="İki Aylık Dönem">${renderOpts('bimonthly')}</optgroup>` +
      `<optgroup label="Diğer İki Aylık Dönemler">${renderOpts('bimonthly-alt')}</optgroup>` +
      `<optgroup label="Tek Ay">${renderOpts('single')}</optgroup>` +
      `<option value="custom"${periodVal === 'custom' ? ' selected' : ''}>Özel Dönem Yaz...</option>`;

    const cardTargetOptions = state.cards.map((c, idx) =>
      `<option value="${escAttr(c.id)}"${cov.targetCardId === c.id ? ' selected' : ''}>${idx + 1}. ${escAttr(c.titleTr || c.tagTr || 'İçerik')}</option>`
    ).join('');

    host.innerHTML = `
      <div class="stack">
        <div class="row cols-issue">
          <div class="field">
            <span class="lbl">Ay / Dönem</span>
            <select id="f-periodSelect">${monthOptions}</select>
          </div>
          <div class="field">
            <span class="lbl">Yıl</span>
            <input type="number" id="f-year" value="${escAttr(state.year)}" min="2000" max="${new Date().getFullYear() + 15}">
          </div>
          <div class="field">
            <span class="lbl">Sayı</span>
            <input type="text" id="f-issueNumber" value="${escAttr(state.issueNumber)}" placeholder="15">
          </div>
        </div>

        ${state.monthMode === 'custom' ? `
        <div class="field">
          <span class="lbl">${isEn ? 'Özel Dönem Adı (EN)' : 'Özel Dönem Adı'}</span>
          <input type="text" id="f-customPeriod" value="${escAttr(isEn ? state.customPeriodEn : state.customPeriodTr)}" placeholder="${isEn ? 'December 2026 Special' : 'Aralık 2026 Özel Sayı'}">
        </div>` : ''}

        ${cov.show !== false ? `
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="lbl">Kapak Görseli</span>
            <div style="display:flex;gap:10px">
              <button type="button" class="link-btn" id="btn-toggle-cover-url">Link ile ekle</button>
              <button type="button" class="link-btn danger" id="btn-hide-cover">Kapağı gizle</button>
            </div>
          </div>
          <input type="file" id="f-coverFile" accept="image/*" hidden>
          <div class="cover-card" id="cover-dropzone" title="Görseli değiştirmek için tıklayın">
            ${cov.image ? `<img src="${escAttr(cov.image)}" alt="" style="${cov.imgFit === 'contain' ? 'object-fit:contain;background:#fff' : cov.imgPos === 'top' ? 'object-position:center 20%' : cov.imgPos === 'bottom' ? 'object-position:center 80%' : ''}">` : ''}
            <div class="overlay-bar">
              <button type="button" class="pill-btn" id="btn-coverUpload">Görsel Değiştir</button>
            </div>
          </div>
          ${cov.image ? renderImgFrameBar('cov', cov.imgPos, cov.imgFit) : ''}
          ${imgWarnings.cover ? `<div class="img-warn">${escAttr(imgWarnings.cover)}</div>` : ''}
          ${showCoverUrlInput ? `<input type="url" id="f-coverUrl" value="${cov.image && !cov.image.startsWith('data:') ? escAttr(cov.image) : ''}" placeholder="https://... görsel adresi yapıştırın">` : ''}
        </div>

        <div class="field">
          <span class="lbl">${isEn ? 'Kapak Başlığı (EN)' : 'Kapak Başlığı'}</span>
          <input type="text" class="title-inp" id="f-coverTitle" value="${escAttr(isEn ? cov.titleEn : cov.titleTr)}" placeholder="Ana manşet başlığı...">
        </div>

        <div class="field">
          <span class="lbl">${isEn ? 'Alt Konular (EN)' : 'Alt Konular'}</span>
          <input type="text" id="f-coverTopics" value="${escAttr(isEn ? cov.topicsEn : cov.topicsTr)}" placeholder="Konu 1 · Konu 2 · Konu 3">
        </div>
        ` : `
        <button type="button" class="btn-add-block" id="btn-show-cover">+ Kapak Alanını Göster</button>
        `}

        <details class="quiet">
          <summary>Sayı & kapak bağlantı ayarları</summary>
          <div class="quiet-body">
            ${cov.show !== false ? `
            <div class="row${cov.linkMode === 'none' ? '' : ' cols-2'}">
              <div class="field">
                <span class="lbl">Kapak Tıklanınca</span>
                <select id="f-coverLinkMode">
                  <option value="none"${cov.linkMode === 'none' ? ' selected' : ''}>Tek Başına Kapak (Bağlantısız)</option>
                  <option value="detail"${cov.linkMode === 'detail' ? ' selected' : ''}>Seçili Haberin Sayfasını Aç</option>
                  <option value="anchor"${cov.linkMode === 'anchor' ? ' selected' : ''}>Seçili Habere Kaydır</option>
                  <option value="url"${cov.linkMode === 'url' ? ' selected' : ''}>Özel Linke Git</option>
                </select>
              </div>
              ${cov.linkMode === 'none' ? '' : cov.linkMode === 'url' ? `
              <div class="field">
                <span class="lbl">Kapak URL</span>
                <input type="url" id="f-coverCustomUrl" value="${escAttr(cov.customUrl)}" placeholder="https://...">
              </div>` : `
              <div class="field">
                <span class="lbl">Hedef İçerik</span>
                <select id="f-coverTargetCard">${cardTargetOptions}</select>
              </div>`}
            </div>
            <div class="field">
              <span class="lbl">Kapak Fotoğraf Kredisi</span>
              <input type="text" id="f-coverCredit" value="${escAttr(cov.credit || '')}" placeholder="Fotoğraf: ...">
            </div>` : ''}

            <div class="row cols-2">
              <div class="field">
                <span class="lbl">Önceki Sayı Linki</span>
                <input type="url" id="f-prevIssueUrl" value="${escAttr(state.prevIssueUrl)}" placeholder="https://...">
              </div>
              <div class="field">
                <span class="lbl">Sonraki Sayı Linki</span>
                <input type="url" id="f-nextIssueUrl" value="${escAttr(state.nextIssueUrl)}" placeholder="Boşsa ok pasif olur">
              </div>
            </div>
            <div class="field">
              <span class="lbl">Arşiv Sayfası Linki</span>
              <input type="url" id="f-archiveUrl" value="${escAttr(state.archiveUrl)}" placeholder="https://ai.ku.edu.tr/media/newsletter/">
            </div>
          </div>
        </details>
      </div>
    `;

    const bind = (id, fn, rerender) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', e => {
        fn(e.target);
        onDataChanged(Boolean(rerender));
      });
    };

    bind('f-periodSelect', el => {
      if (el.value === 'custom') {
        state.monthMode = 'custom';
      } else {
        state.monthMode = 'preset';
        state.monthId = el.value;
      }
    }, true);

    bind('f-year', el => { state.year = el.value; });
    bind('f-issueNumber', el => { state.issueNumber = el.value; });
    bind('f-customPeriod', el => {
      if (isEn) state.customPeriodEn = el.value; else state.customPeriodTr = el.value;
    });
    bind('f-coverTitle', el => { if (isEn) cov.titleEn = el.value; else cov.titleTr = el.value; });
    bind('f-coverTopics', el => { if (isEn) cov.topicsEn = el.value; else cov.topicsTr = el.value; });
    bind('f-coverLinkMode', el => { cov.linkMode = el.value; }, true);
    bind('f-coverTargetCard', el => { cov.targetCardId = el.value; });
    bind('f-coverCustomUrl', el => { cov.customUrl = el.value; });
    bind('f-coverCredit', el => { cov.credit = el.value; });
    bind('f-prevIssueUrl', el => { state.prevIssueUrl = el.value; });
    bind('f-nextIssueUrl', el => { state.nextIssueUrl = el.value; });
    bind('f-archiveUrl', el => { state.archiveUrl = el.value; });

    document.getElementById('btn-hide-cover')?.addEventListener('click', () => { cov.show = false; onDataChanged(true); });
    document.getElementById('btn-show-cover')?.addEventListener('click', () => { cov.show = true; onDataChanged(true); });
    document.getElementById('btn-toggle-cover-url')?.addEventListener('click', () => {
      showCoverUrlInput = !showCoverUrlInput;
      renderIssuePanel();
    });
    document.getElementById('f-coverUrl')?.addEventListener('change', e => {
      const url = window.KUISGenerator.safeUrl(e.target.value, '');
      if (url && url !== '#') {
        cov.image = url;
        imgWarnings.cover = '';
        onDataChanged(true);
      }
    });

    const fileInput = document.getElementById('f-coverFile');
    document.getElementById('cover-dropzone')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = await compressImageFile(file, { maxWidth: 1500, maxHeight: 1000, targetMaxKB: 220, minWarnWidth: 600 });
      cov.image = res.dataUrl;
      imgWarnings.cover = res.lowResWarn;
      previewDetailSlug = null;
      onDataChanged(true);
    });
    host.querySelectorAll('[data-cov-pos]').forEach(b => b.addEventListener('click', () => {
      cov.imgPos = b.getAttribute('data-cov-pos');
      cov.imgFit = 'cover';
      onDataChanged(true);
    }));
    host.querySelectorAll('[data-cov-fit]').forEach(b => b.addEventListener('click', () => {
      cov.imgFit = b.getAttribute('data-cov-fit');
      onDataChanged(true);
    }));
  }

  // ---------------- TAB 2: İÇERİKLER (CLEAN LIST <-> FOCUSED SINGLE EDITOR) ----------------
  function renderCardsPanel() {
    const host = document.getElementById('panel-cards');
    const isEn = lang === 'en';
    const editingCardIdx = state.cards.findIndex(c => c.id === activeCardId);

    // VIEW A: Calm Master List
    if (editingCardIdx === -1) {
      activeCardId = null;
      const layoutLabel = l => l === 'side-right' ? 'Sağ görsel' : l === 'pair' ? 'İkili kart' : 'Sol görsel';
      const rowsHtml = state.cards.map((c, idx) => {
        const dotCls = c.tagColor === 'blue' ? ' blue' : c.tagColor === 'teal' ? ' teal' : c.tagColor === 'navy' ? ' navy' : '';
        const tag = (isEn ? (c.tagEn || c.tagTr) : c.tagTr) || 'İçerik';
        const title = (isEn ? (c.titleEn || c.titleTr) : c.titleTr) || 'Başlıksız içerik';
        return `
        <div class="list-card" data-edit-card="${escAttr(c.id)}" draggable="true" data-drag-list="cards" data-drag-idx="${idx}">
          <div class="list-thumb">${c.image ? `<img src="${escAttr(c.image)}" alt="">` : 'Metin'}</div>
          <div class="list-info">
            <div class="list-meta"><span class="dot${dotCls}"></span><span>${escAttr(tag)}</span><span>· ${layoutLabel(c.layout)}</span></div>
            <div class="list-title">${escAttr(title)}</div>
          </div>
          <div class="list-actions">
            <button type="button" class="mini-btn" data-move-card="${idx}:-1" title="Yukarı"${idx === 0 ? ' disabled' : ''}>${ICO.arrowUp}</button>
            <button type="button" class="mini-btn" data-move-card="${idx}:1" title="Aşağı"${idx === state.cards.length - 1 ? ' disabled' : ''}>${ICO.arrowDown}</button>
            <button type="button" class="mini-btn del" data-del-card="${idx}" title="Sil">${ICO.x}</button>
          </div>
        </div>`;
      }).join('');

      host.innerHTML = `
        <div class="stack">
          ${rowsHtml}
          <button type="button" class="btn-add-block" id="btn-add-card">+ Yeni İçerik Ekle</button>
        </div>
      `;

      host.querySelectorAll('[data-edit-card]').forEach(el => {
        el.addEventListener('click', e => {
          if (e.target.closest('button')) return;
          activeCardId = el.getAttribute('data-edit-card');
          cardSubTab = 'card';
          previewDetailSlug = null;
          renderCardsPanel();
          document.getElementById('editor-scroll')?.scrollTo(0, 0);
          schedulePreview(true, { forceHome: true, scrollToAnchor: computeCardSlugById(activeCardId) });
        });
      });

      host.querySelectorAll('[data-move-card]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const [iStr, dStr] = btn.getAttribute('data-move-card').split(':');
          const i = +iStr, j = i + (+dStr);
          if (j < 0 || j >= state.cards.length) return;
          [state.cards[i], state.cards[j]] = [state.cards[j], state.cards[i]];
          onDataChanged(true);
        });
      });

      host.querySelectorAll('[data-del-card]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const i = +btn.getAttribute('data-del-card');
          if (state.cards.length <= 1 && !confirm('Son içeriği silmek istiyor musunuz?')) return;
          pushUndoSnapshot();
          const removed = state.cards.splice(i, 1)[0];
          if (removed && state.cover && state.cover.targetCardId === removed.id) {
            state.cover.targetCardId = state.cards[0]?.id || '';
          }
          onDataChanged(true);
        });
      });

      document.getElementById('btn-add-card')?.addEventListener('click', () => {
        const id = 'c' + Date.now();
        state.cards.push({
          id,
          anchorId: '',
          layout: 'side-left',
          tagTr: 'Haber',
          tagEn: 'News',
          tagColor: 'red',
          image: A.sampleNews1 || '',
          detailImage: '',
          altTr: '',
          credit: '',
          titleTr: '',
          titleEn: '',
          summaryTr: '',
          summaryEn: '',
          quoteTr: '',
          quoteEn: '',
          quoteAuthorTr: '',
          quoteAuthorEn: '',
          citationTr: '',
          citationEn: '',
          citationVenueTr: '',
          citationVenueEn: '',
          citationYear: '',
          authorMetaTr: '',
          authorMetaEn: '',
          buttonTr: 'Devamı →',
          buttonEn: 'Read more →',
          actionMode: 'detail',
          fullContentTr: '',
          fullContentEn: '',
          buttonUrl: '',
          externalBtnTr: 'İlgili Bağlantıya Git →',
          externalBtnEn: 'Open External Link →'
        });
        activeCardId = id;
        cardSubTab = 'card';
        previewDetailSlug = null;
        onDataChanged(true, { forceHome: true, scrollToAnchor: computeCardSlugById(id) });
      });
      return;
    }

    // VIEW B: Focused Single-Card Editor (Split cleanly into "1. Bülten Kartı" vs "2. Açılan Sayfa")
    const c = state.cards[editingCardIdx];
    const addons = openAddons[c.id] || (openAddons[c.id] = {});
    const isDetail = c.actionMode !== 'link';
    const slug = computeCardSlugById(c.id);

    const showQuote = addons.quote !== undefined ? addons.quote : Boolean(c.quoteTr || c.quoteEn);
    const showCite = addons.cite !== undefined ? addons.cite : Boolean(c.citationTr || c.citationVenueTr);
    const showExtLink = addons.link !== undefined ? addons.link : Boolean(isDetail && c.buttonUrl);
    const showBtnText = addons.btn !== undefined ? addons.btn : Boolean(c.buttonTr && c.buttonTr !== 'Devamı →');
    const showMeta = addons.meta !== undefined ? addons.meta : Boolean(c.authorMetaTr || c.credit);
    const showDetailImg = addons.detailImg !== undefined ? addons.detailImg : Boolean(c.detailImage);

    const colors = [
      { id: 'red', hex: '#a6192e', title: 'Koç Kırmızısı' },
      { id: 'blue', hex: '#2068b0', title: 'KUIS Mavisi' },
      { id: 'teal', hex: '#0f7a6e', title: 'Petrol Yeşili' },
      { id: 'navy', hex: '#102857', title: 'KUIS Lacivert' }
    ];

    const cardViewHtml = `
        <div class="media-layout-box">
          <div>
            <input type="file" id="fc-file" accept="image/*" hidden>
            <div class="thumb-uploader" id="fc-thumb-box">
              ${c.image ? `<img src="${escAttr(c.image)}" alt="" style="${c.imgFit === 'contain' ? 'object-fit:contain;background:#fff' : c.imgPos === 'top' ? 'object-position:center 20%' : c.imgPos === 'bottom' ? 'object-position:center 80%' : ''}">` : '<span>+ Görsel</span>'}
              <div class="hover-cap">Görsel Seç</div>
            </div>
            <div class="thumb-links">
              <button type="button" class="link-btn" id="fc-toggle-url">URL</button>
              ${c.image ? `<button type="button" class="link-btn danger" id="fc-clear-img">Kaldır</button>` : ''}
            </div>
          </div>

          <div class="stack" style="gap:9px">
            <div class="field">
              <span class="lbl">Kart Düzeni</span>
              <div class="layout-pills">
                <button type="button" class="layout-pill${c.layout === 'side-left' ? ' active' : ''}" data-layout="side-left">◧ Sol</button>
                <button type="button" class="layout-pill${c.layout === 'side-right' ? ' active' : ''}" data-layout="side-right">◨ Sağ</button>
                <button type="button" class="layout-pill${c.layout === 'pair' ? ' active' : ''}" data-layout="pair">◫ İkili</button>
              </div>
            </div>

            <div class="field">
              <span class="lbl">${isEn ? 'Kategori (EN)' : 'Kategori'}</span>
              <div class="tag-color-row">
                <input type="text" data-cfield="${isEn ? 'tagEn' : 'tagTr'}" value="${escAttr(isEn ? c.tagEn : c.tagTr)}" placeholder="${isEn ? 'Research' : 'Araştırma'}">
                <div class="color-dots">
                  ${colors.map(col => `<button type="button" class="color-dot${c.tagColor === col.id ? ' active' : ''}" style="background:${col.hex}" data-color="${col.id}" title="${col.title}"></button>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        ${c.image ? renderImgFrameBar('card', c.imgPos, c.imgFit) : ''}
        ${imgWarnings[c.id] ? `<div class="img-warn">${escAttr(imgWarnings[c.id])}</div>` : ''}

        ${addons.urlInput ? `
        <input type="url" id="fc-img-url" value="${c.image && !c.image.startsWith('data:') ? escAttr(c.image) : ''}" placeholder="https://... görsel adresi yapıştırın">
        ` : ''}

        <div class="field">
          <span class="lbl">${isEn ? 'Başlık (EN)' : 'Başlık'}</span>
          <input type="text" class="title-inp" data-cfield="${isEn ? 'titleEn' : 'titleTr'}" value="${escAttr(isEn ? c.titleEn : c.titleTr)}" placeholder="Haber veya makale başlığı...">
        </div>

        <div class="field">
          <span class="lbl">${isEn ? 'Kart Özeti (EN)' : 'Kısa Özet'}</span>
          <textarea data-cfield="${isEn ? 'summaryEn' : 'summaryTr'}" placeholder="Bülten ana sayfasında görünecek kısa özet...">${escAttr(isEn ? c.summaryEn : c.summaryTr)}</textarea>
        </div>

        <div class="field">
          <span class="lbl">Butona Tıklanınca</span>
          <div class="seg-full">
            <button type="button" class="${isDetail ? 'active' : ''}" data-amode="detail">Açılan Sayfaya Git</button>
            <button type="button" class="${!isDetail ? 'active' : ''}" data-amode="link">Direkt Linke Git</button>
          </div>
        </div>

        ${isDetail ? `
        <button type="button" class="btn-add-block" id="btn-go-page-tab" style="display:inline-flex;align-items:center;justify-content:center;gap:6px">
          <span>Açılan Sayfanın İçeriğini Düzenle</span>${ICO.arrowRight}
        </button>
        ` : `
        <div class="field">
          <span class="lbl">Yönlendirme Linki</span>
          <input type="url" data-cfield="buttonUrl" value="${escAttr(c.buttonUrl || '')}" placeholder="https://...">
        </div>
        `}

        <div class="chips-row">
          <button type="button" class="chip${showBtnText ? ' active' : ''}" data-chip="btn">${showBtnText ? '✓' : '+'} Buton Yazısı</button>
          <button type="button" class="chip${showQuote ? ' active' : ''}" data-chip="quote">${showQuote ? '✓' : '+'} Alıntı Söz</button>
          <button type="button" class="chip${showCite ? ' active' : ''}" data-chip="cite">${showCite ? '✓' : '+'} Makale Künyesi</button>
        </div>

        ${showBtnText ? `
        <div class="addon-card">
          <div class="addon-head"><span>Karttaki Buton Yazısı</span><button type="button" class="link-btn" data-close-addon="btn">Gizle</button></div>
          <input type="text" data-cfield="${isEn ? 'buttonEn' : 'buttonTr'}" value="${escAttr(isEn ? c.buttonEn : c.buttonTr)}" placeholder="Devamı → / Makale → / Kayıt →">
        </div>` : ''}

        ${showQuote ? `
        <div class="addon-card">
          <div class="addon-head"><span>Alıntı Söz</span><button type="button" class="link-btn danger" data-clear-addon="quote">Kaldır</button></div>
          <input type="text" data-cfield="${isEn ? 'quoteEn' : 'quoteTr'}" value="${escAttr(isEn ? c.quoteEn : c.quoteTr)}" placeholder="“Alıntı cümlesi...”">
          <input type="text" data-cfield="${isEn ? 'quoteAuthorEn' : 'quoteAuthorTr'}" value="${escAttr(isEn ? c.quoteAuthorEn : c.quoteAuthorTr)}" placeholder="Kişi ve unvanı">
        </div>` : ''}

        ${showCite ? `
        <div class="addon-card">
          <div class="addon-head"><span>Makale / Yayın Künyesi</span><button type="button" class="link-btn danger" data-clear-addon="cite">Kaldır</button></div>
          <input type="text" data-cfield="${isEn ? 'citationEn' : 'citationTr'}" value="${escAttr(isEn ? c.citationEn : c.citationTr)}" placeholder="Yazarlar (Ad Soyad, Ad Soyad)">
          <div class="row cols-2">
            <input type="text" data-cfield="${isEn ? 'citationVenueEn' : 'citationVenueTr'}" value="${escAttr(isEn ? c.citationVenueEn : c.citationVenueTr)}" placeholder="Dergi / Konferans">
            <input type="text" data-cfield="citationYear" value="${escAttr(c.citationYear || '')}" placeholder="Yıl (2026)">
          </div>
        </div>` : ''}
    `;

    const inlineImgs = Array.isArray(c.inlineImages) ? c.inlineImages : [];
    const initialEditorHtml = window.KUISGenerator.renderRichBody(
      isEn ? (c.fullContentEn || '') : (c.fullContentTr || ''),
      inlineImgs,
      editingCardIdx
    );

    const RT_ICO = {
      h: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M17 12h3"/><path d="M17 18h3"/><path d="M20 12v6"/></svg>',
      ul: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
      ol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
      quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
      hr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"><line x1="3" x2="21" y1="12" y2="12"/></svg>',
      link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
      clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/><path d="m18 14 4 4"/><path d="m22 14-4 4"/></svg>',
      undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
      redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"/></svg>',
      img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
      expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="m15 3 6 0 0 6"/><path d="m9 21-6 0 0-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>'
    };

    const pageViewHtml = !isDetail ? `
      <div class="addon-card" style="padding:14px;gap:10px">
        <div style="font-size:12.5px;color:var(--ink)">Bu kart şu an <b>Direkt Linke Git</b> modunda.</div>
        <button type="button" class="btn-add-block" id="btn-enable-detail">Açılan Sayfa Moduna Geç</button>
      </div>
    ` : `
        <div class="field" style="gap:5px">
          <span class="lbl">${isEn ? 'Sayfa İçeriği (EN)' : 'Sayfa İçeriği'}</span>
          <input type="file" id="fc-inline-img-file" accept="image/*" hidden>
          <div class="wysiwyg-shell" id="fc-wysiwyg-shell">
            <div class="rich-toolbar" id="fc-toolbar">
              <button type="button" class="rt-btn" id="btn-fmt-b" title="Kalın (Ctrl+B)"><b>B</b></button>
              <button type="button" class="rt-btn" id="btn-fmt-i" title="İtalik (Ctrl+I)"><i>I</i></button>
              <button type="button" class="rt-btn" id="btn-fmt-u" title="Altı Çizili (Ctrl+U)"><u>U</u></button>
              <span class="rt-sep"></span>
              <button type="button" class="rt-btn" id="btn-ins-h" title="Alt Başlık">${RT_ICO.h}</button>
              <button type="button" class="rt-btn" id="btn-ins-ul" title="Madde Listesi">${RT_ICO.ul}</button>
              <button type="button" class="rt-btn" id="btn-ins-ol" title="Numaralı Liste">${RT_ICO.ol}</button>
              <button type="button" class="rt-btn" id="btn-ins-quote" title="Alıntı Kutusu">${RT_ICO.quote}</button>
              <button type="button" class="rt-btn" id="btn-ins-hr" title="Ayırıcı Çizgi">${RT_ICO.hr}</button>
              <button type="button" class="rt-btn" id="btn-ins-link" title="Bağlantı Ekle (Ctrl+K)">${RT_ICO.link}</button>
              <button type="button" class="rt-btn" id="btn-fmt-clear" title="Biçimi Temizle">${RT_ICO.clear}</button>
              <span class="rt-sep"></span>
              <button type="button" class="rt-btn" id="btn-ed-undo" title="Geri Al (Ctrl+Z)">${RT_ICO.undo}</button>
              <button type="button" class="rt-btn" id="btn-ed-redo" title="İleri Al (Ctrl+Y)">${RT_ICO.redo}</button>
              <div class="rt-right">
                <button type="button" class="rt-btn photo" id="btn-ins-photo" title="Fotoğraf ekle (sürükle-bırak veya Ctrl+V ile de eklenebilir)">${RT_ICO.img}<span>Fotoğraf</span></button>
                <button type="button" class="rt-btn" id="btn-ed-expand" title="Geniş yazım ekranı">${RT_ICO.expand}</button>
              </div>
            </div>
            <div class="inline-link-bar" id="fc-link-bar" hidden>
              <input type="url" id="fc-link-url" placeholder="https://ai.ku.edu.tr/...">
              <button type="button" class="apply" id="fc-link-apply">Uygula</button>
              <button type="button" id="fc-link-cancel">İptal</button>
            </div>
            <div class="wysiwyg-editor" id="fc-editor" contenteditable="true" data-cfield="${isEn ? 'fullContentEn' : 'fullContentTr'}" data-placeholder="Sayfa içeriğini doğrudan buraya yazın veya Word'den yapıştırın. Fotoğrafı sürükleyip bırakabilir veya Ctrl+V ile yapıştırabilirsiniz...">${initialEditorHtml}</div>
          </div>
        </div>

        <div class="chips-row">
          <button type="button" class="chip${c.showSummaryInDetail ? ' active' : ''}" id="btn-toggle-detail-lead">${c.showSummaryInDetail ? '✓' : '+'} Kart Özetini Üstte Göster</button>
          <button type="button" class="chip${showExtLink ? ' active' : ''}" data-chip="link">${showExtLink ? '✓' : '+'} Sayfa Altı Link Butonu</button>
          <button type="button" class="chip${showDetailImg ? ' active' : ''}" data-chip="detailImg">${showDetailImg ? '✓' : '+'} Farklı Kapak Görseli</button>
          <button type="button" class="chip${showMeta ? ' active' : ''}" data-chip="meta">${showMeta ? '✓' : '+'} Yazar / Foto Kredisi</button>
        </div>

        ${showExtLink ? `
        <div class="addon-card">
          <div class="addon-head"><span>Sayfa Altı Yönlendirme Butonu</span><button type="button" class="link-btn danger" data-clear-addon="link">Kaldır</button></div>
          <input type="url" data-cfield="buttonUrl" value="${escAttr(c.buttonUrl || '')}" placeholder="https://... (makale, kayıt vb.)">
          <input type="text" data-cfield="${isEn ? 'externalBtnEn' : 'externalBtnTr'}" value="${escAttr(isEn ? c.externalBtnEn : c.externalBtnTr)}" placeholder="Buton adı (Örn: Makaleyi İncele →)">
        </div>` : ''}

        ${showDetailImg ? `
        <div class="addon-card">
          <div class="addon-head"><span>Açılan Sayfaya Özel Görsel</span><button type="button" class="link-btn danger" data-clear-addon="detailImg">Kart Görselini Kullan</button></div>
          <input type="file" id="fc-detail-file" accept="image/*" hidden>
          <div class="cover-card" id="fc-detail-drop" style="aspect-ratio:16/7">
            ${(c.detailImage || c.image) ? `<img src="${escAttr(c.detailImage || c.image)}" alt="">` : ''}
            <div class="overlay-bar"><button type="button" class="pill-btn">Görsel Seç</button></div>
          </div>
        </div>` : ''}

        ${showMeta ? `
        <div class="addon-card">
          <div class="addon-head"><span>Yazar & Fotoğraf Kredisi</span><button type="button" class="link-btn danger" data-clear-addon="meta">Kaldır</button></div>
          <input type="text" data-cfield="${isEn ? 'authorMetaEn' : 'authorMetaTr'}" value="${escAttr(isEn ? c.authorMetaEn : c.authorMetaTr)}" placeholder="Yazar veya ekip adı">
          <input type="text" data-cfield="credit" value="${escAttr(c.credit || '')}" placeholder="Fotoğraf kredisi">
        </div>` : ''}
    `;

    host.innerHTML = `
      <div class="focus-topbar">
        <button type="button" class="btn-back-list" id="btn-back-cards">${ICO.arrowLeft}<span>İçerikler (${editingCardIdx + 1}/${state.cards.length})</span></button>
        <div class="step-nav">
          <button type="button" id="btn-prev-card"${editingCardIdx === 0 ? ' disabled' : ''}>${ICO.chevronLeft}<span>Önceki</span></button>
          <button type="button" id="btn-next-card"${editingCardIdx === state.cards.length - 1 ? ' disabled' : ''}><span>Sonraki</span>${ICO.chevronRight}</button>
        </div>
      </div>

      <div class="stack">
        <div class="seg-full">
          <button type="button" class="${cardSubTab === 'card' ? 'active' : ''}" data-subtab="card">1. Bülten Kartı</button>
          <button type="button" class="${cardSubTab === 'page' ? 'active' : ''}" data-subtab="page">2. Açılan Sayfa</button>
        </div>

        ${cardSubTab === 'page' ? pageViewHtml : cardViewHtml}
      </div>
    `;

    document.getElementById('btn-back-cards')?.addEventListener('click', () => {
      activeCardId = null;
      cardSubTab = 'card';
      previewDetailSlug = null;
      renderCardsPanel();
      schedulePreview(true, { forceHome: true });
    });
    document.getElementById('btn-prev-card')?.addEventListener('click', () => {
      if (editingCardIdx > 0) {
        activeCardId = state.cards[editingCardIdx - 1].id;
        const isPage = cardSubTab === 'page' && state.cards[editingCardIdx - 1].actionMode !== 'link';
        previewDetailSlug = isPage ? computeCardSlugById(activeCardId) : null;
        renderCardsPanel();
        schedulePreview(true, isPage ? {} : { forceHome: true, scrollToAnchor: computeCardSlugById(activeCardId) });
      }
    });
    document.getElementById('btn-next-card')?.addEventListener('click', () => {
      if (editingCardIdx < state.cards.length - 1) {
        activeCardId = state.cards[editingCardIdx + 1].id;
        const isPage = cardSubTab === 'page' && state.cards[editingCardIdx + 1].actionMode !== 'link';
        previewDetailSlug = isPage ? computeCardSlugById(activeCardId) : null;
        renderCardsPanel();
        schedulePreview(true, isPage ? {} : { forceHome: true, scrollToAnchor: computeCardSlugById(activeCardId) });
      }
    });

    const switchCardSubTab = nextTab => {
      cardSubTab = nextTab;
      const isPage = nextTab === 'page' && c.actionMode !== 'link';
      previewDetailSlug = isPage ? slug : null;
      renderCardsPanel();
      schedulePreview(true, isPage ? {} : { forceHome: true, scrollToAnchor: slug });
    };
    host.querySelectorAll('[data-subtab]').forEach(b => {
      b.addEventListener('click', () => switchCardSubTab(b.getAttribute('data-subtab')));
    });
    document.getElementById('btn-go-page-tab')?.addEventListener('click', () => switchCardSubTab('page'));
    document.getElementById('btn-enable-detail')?.addEventListener('click', () => {
      c.actionMode = 'detail';
      previewDetailSlug = slug;
      onDataChanged(true);
    });

    // Image handlers
    const fileInp = document.getElementById('fc-file');
    document.getElementById('fc-thumb-box')?.addEventListener('click', () => fileInp?.click());
    fileInp?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = await compressImageFile(file, { maxWidth: 1200, maxHeight: 900, targetMaxKB: 165, minWarnWidth: 400 });
      c.image = res.dataUrl;
      imgWarnings[c.id] = res.lowResWarn;
      onDataChanged(true);
    });
    host.querySelectorAll('[data-card-pos]').forEach(b => b.addEventListener('click', () => {
      c.imgPos = b.getAttribute('data-card-pos');
      c.imgFit = 'cover';
      onDataChanged(true);
    }));
    host.querySelectorAll('[data-card-fit]').forEach(b => b.addEventListener('click', () => {
      c.imgFit = b.getAttribute('data-card-fit');
      onDataChanged(true);
    }));
    document.getElementById('fc-clear-img')?.addEventListener('click', () => {
      c.image = '';
      imgWarnings[c.id] = '';
      onDataChanged(true);
    });
    document.getElementById('fc-toggle-url')?.addEventListener('click', () => {
      addons.urlInput = !addons.urlInput;
      renderCardsPanel();
    });
    document.getElementById('fc-img-url')?.addEventListener('change', e => {
      const url = window.KUISGenerator.safeUrl(e.target.value, '');
      if (url && url !== '#') {
        c.image = url;
        imgWarnings[c.id] = '';
        onDataChanged(true);
      }
    });

    const detailFileInp = document.getElementById('fc-detail-file');
    document.getElementById('fc-detail-drop')?.addEventListener('click', () => detailFileInp?.click());
    detailFileInp?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const res = await compressImageFile(file, { maxWidth: 1400, maxHeight: 1050, targetMaxKB: 200, minWarnWidth: 500 });
      c.detailImage = res.dataUrl;
      onDataChanged(true);
    });

    // Layout & Color dots & Action mode
    host.querySelectorAll('[data-layout]').forEach(b => {
      b.addEventListener('click', () => { c.layout = b.getAttribute('data-layout'); onDataChanged(true); });
    });
    host.querySelectorAll('[data-color]').forEach(b => {
      b.addEventListener('click', () => { c.tagColor = b.getAttribute('data-color'); onDataChanged(true); });
    });
    host.querySelectorAll('[data-amode]').forEach(b => {
      b.addEventListener('click', () => {
        c.actionMode = b.getAttribute('data-amode');
        if (c.actionMode === 'link') {
          previewDetailSlug = null;
          onDataChanged(true, { forceHome: true });
        } else {
          onDataChanged(true);
        }
      });
    });

    // Text fields (normal input/textarea)
    host.querySelectorAll('input[data-cfield], textarea[data-cfield]').forEach(inp => {
      const key = inp.getAttribute('data-cfield');
      inp.addEventListener('input', () => {
        c[key] = inp.value;
        onDataChanged(false);
      });
    });

    // Gerçek Word / Notion benzeri WYSIWYG görsel editör (doğrudan fotoğraf üstü kontroller + temiz Word yapıştırma + odak modu)
    const editorEl = document.getElementById('fc-editor');
    if (editorEl) {
      const proseKey = editorEl.getAttribute('data-cfield');
      const shellEl = document.getElementById('fc-wysiwyg-shell');
      const linkBar = document.getElementById('fc-link-bar');
      const linkInp = document.getElementById('fc-link-url');
      let savedRange = null;

      // Her fotoğraf figürüne doğrudan üst kontrol çubuğu + satır içi alt yazı kutusu bağla
      function decorateFigure(fig) {
        const idx = parseInt(fig.getAttribute('data-inline-idx'), 10);
        const im = c.inlineImages?.[idx];
        if (!im) { fig.remove(); return; }
        fig.setAttribute('contenteditable', 'false');
        const w = im.width || 'full';
        const al = im.align || 'center';
        fig.className = `detail-figure fig-w-${w} fig-a-${al}${fig.classList.contains('is-selected') ? ' is-selected' : ''}`;
        fig.innerHTML = `
          <div class="fig-tools">
            <div class="fig-grp">
              <button type="button" class="${w === 'full' ? 'on' : ''}" data-fw="full">Tam</button>
              <button type="button" class="${w === 'large' ? 'on' : ''}" data-fw="large">%80</button>
              <button type="button" class="${w === 'medium' ? 'on' : ''}" data-fw="medium">%60</button>
              <button type="button" class="${w === 'small' ? 'on' : ''}" data-fw="small">%42</button>
            </div>
            <div class="fig-grp">
              <button type="button" class="${al === 'left' ? 'on' : ''}" data-fa="left">Sol</button>
              <button type="button" class="${al === 'center' ? 'on' : ''}" data-fa="center">Orta</button>
              <button type="button" class="${al === 'right' ? 'on' : ''}" data-fa="right">Sağ</button>
            </div>
            <div class="fig-grp">
              <button type="button" data-fmove="-1" title="Yukarı taşı">↑</button>
              <button type="button" data-fmove="1" title="Aşağı taşı">↓</button>
              <button type="button" class="del" data-fdel="1" title="Fotoğrafı sil">✕</button>
            </div>
          </div>
          <img src="${escAttr(im.src)}" alt="">
          <input type="text" class="fig-cap-input" value="${escAttr(im.caption || '')}" placeholder="Alt yazı ekle (opsiyonel)...">
        `;

        fig.addEventListener('click', e => {
          editorEl.querySelectorAll('figure.is-selected').forEach(f => { if (f !== fig) f.classList.remove('is-selected'); });
          fig.classList.add('is-selected');
          e.stopPropagation();
        });
        fig.querySelectorAll('[data-fw]').forEach(b => b.addEventListener('click', e => {
          e.stopPropagation();
          im.width = b.getAttribute('data-fw');
          decorateFigure(fig);
          syncEditorToState();
        }));
        fig.querySelectorAll('[data-fa]').forEach(b => b.addEventListener('click', e => {
          e.stopPropagation();
          im.align = b.getAttribute('data-fa');
          decorateFigure(fig);
          syncEditorToState();
        }));
        fig.querySelectorAll('[data-fmove]').forEach(b => b.addEventListener('click', e => {
          e.stopPropagation();
          const dir = +b.getAttribute('data-fmove');
          if (dir < 0 && fig.previousElementSibling) fig.previousElementSibling.before(fig);
          else if (dir > 0 && fig.nextElementSibling) fig.nextElementSibling.after(fig);
          syncEditorToState();
        }));
        fig.querySelector('[data-fdel]')?.addEventListener('click', e => {
          e.stopPropagation();
          const curIdx = parseInt(fig.getAttribute('data-inline-idx'), 10);
          fig.remove();
          if (Array.isArray(c.inlineImages)) c.inlineImages.splice(curIdx, 1);
          // Kalan figürlerin indekslerini kaydır
          editorEl.querySelectorAll('figure[data-inline-idx]').forEach(other => {
            const oi = parseInt(other.getAttribute('data-inline-idx'), 10);
            if (oi > curIdx) {
              other.setAttribute('data-inline-idx', String(oi - 1));
              decorateFigure(other);
            }
          });
          syncEditorToState();
        });
        const capInp = fig.querySelector('.fig-cap-input');
        capInp?.addEventListener('mousedown', e => e.stopPropagation());
        capInp?.addEventListener('input', () => {
          im.caption = capInp.value;
          syncEditorToState();
        });
      }

      editorEl.querySelectorAll('figure.detail-figure').forEach(decorateFigure);

      function cleanNode(node) {
        if (node.nodeType === 3) return escAttr(node.nodeValue || '').replace(/&quot;/g, '"');
        if (node.nodeType !== 1) return '';
        const tag = node.tagName.toLowerCase();
        if (tag === 'figure' && node.hasAttribute('data-inline-idx')) {
          return `<figure data-inline-idx="${escAttr(node.getAttribute('data-inline-idx'))}"></figure>`;
        }
        if (tag === 'hr') return '<hr>';
        if (tag === 'br') return '<br>';
        if (tag === 'script' || tag === 'style' || tag === 'meta' || tag === 'link') return '';
        const inner = [...node.childNodes].map(cleanNode).join('');
        if (tag === 'b' || tag === 'strong') return inner ? `<strong>${inner}</strong>` : '';
        if (tag === 'i' || tag === 'em') return inner ? `<em>${inner}</em>` : '';
        if (tag === 'u') return inner ? `<u>${inner}</u>` : '';
        if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') return inner.trim() ? `<h3>${inner}</h3>` : '';
        if (tag === 'blockquote') return inner.trim() ? `<blockquote>${inner}</blockquote>` : '';
        if (tag === 'ul') return inner.trim() ? `<ul>${inner}</ul>` : '';
        if (tag === 'ol') return inner.trim() ? `<ol>${inner}</ol>` : '';
        if (tag === 'li') return `<li>${inner}</li>`;
        if (tag === 'a') {
          const href = window.KUISGenerator.safeUrl(node.getAttribute('href') || '', '#');
          return inner ? `<a href="${escAttr(href)}">${inner}</a>` : '';
        }
        if (tag === 'p' || tag === 'div') {
          const t = inner.trim();
          if (!t || t === '<br>') return '';
          if (/^<(h3|ul|ol|blockquote|figure|p|hr)\b/i.test(t)) return t;
          return `<p>${t}</p>`;
        }
        return inner;
      }

      function serializeEditor() {
        const parts = [];
        let inlineBuf = '';
        const flushInline = () => {
          if (inlineBuf.trim()) parts.push(`<p>${inlineBuf.trim()}</p>`);
          inlineBuf = '';
        };
        editorEl.childNodes.forEach(n => {
          const html = cleanNode(n);
          if (!html) return;
          if (/^<(p|h3|ul|ol|blockquote|figure|hr)\b/i.test(html)) {
            flushInline();
            parts.push(html);
          } else {
            inlineBuf += html;
          }
        });
        flushInline();
        return parts.join('\n');
      }

      function syncEditorToState() {
        c[proseKey] = serializeEditor();
        onDataChanged(false);
      }

      function saveSelection() {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0 && editorEl.contains(sel.anchorNode)) {
          savedRange = sel.getRangeAt(0).cloneRange();
        }
      }

      function restoreSelection() {
        editorEl.focus();
        if (savedRange) {
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(savedRange);
        }
      }

      function findBlockAncestor(node) {
        let cur = node && node.nodeType === 3 ? node.parentElement : node;
        while (cur && cur !== editorEl) {
          if (/^(P|DIV|H1|H2|H3|H4|BLOCKQUOTE)$/.test(cur.tagName)) return cur;
          cur = cur.parentElement;
        }
        return null;
      }

      function updateToolbarActive() {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount || !editorEl.contains(sel.anchorNode)) return;
        const blk = findBlockAncestor(sel.anchorNode);
        const setOn = (id, on) => document.getElementById(id)?.classList.toggle('active', Boolean(on));
        try {
          setOn('btn-fmt-b', document.queryCommandState('bold'));
          setOn('btn-fmt-i', document.queryCommandState('italic'));
          setOn('btn-fmt-u', document.queryCommandState('underline'));
          setOn('btn-ins-ul', document.queryCommandState('insertUnorderedList'));
          setOn('btn-ins-ol', document.queryCommandState('insertOrderedList'));
        } catch (e) {}
        setOn('btn-ins-h', blk && blk.tagName === 'H3');
        setOn('btn-ins-quote', blk && blk.tagName === 'BLOCKQUOTE');
      }

      async function insertPhotoFile(file) {
        if (!file || !file.type.startsWith('image/')) return;
        const res = await compressImageFile(file, { maxWidth: 1200, maxHeight: 900, targetMaxKB: 180, minWarnWidth: 360 });
        if (!Array.isArray(c.inlineImages)) c.inlineImages = [];
        const newIdx = c.inlineImages.length;
        c.inlineImages.push({ id: 'img-' + Date.now(), src: res.dataUrl, width: 'large', align: 'center', caption: '' });

        const fig = document.createElement('figure');
        fig.setAttribute('data-inline-idx', String(newIdx));
        fig.classList.add('is-selected');
        decorateFigure(fig);
        const afterP = document.createElement('p');
        afterP.innerHTML = '<br>';

        restoreSelection();
        const sel = window.getSelection();
        const blk = sel && sel.rangeCount ? findBlockAncestor(sel.anchorNode) : null;
        if (blk && blk.parentElement === editorEl) blk.after(fig, afterP);
        else editorEl.append(fig, afterP);
        syncEditorToState();
      }

      editorEl.addEventListener('click', () => {
        editorEl.querySelectorAll('figure.is-selected').forEach(f => f.classList.remove('is-selected'));
      });
      editorEl.addEventListener('input', () => { saveSelection(); updateToolbarActive(); syncEditorToState(); });
      editorEl.addEventListener('keyup', () => { saveSelection(); updateToolbarActive(); });
      editorEl.addEventListener('mouseup', () => { saveSelection(); updateToolbarActive(); });

      // Klavye kısayolları (Ctrl+K link, Enter ile alıntıdan temiz çıkış, Esc ile odak modundan çıkış)
      editorEl.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          document.getElementById('btn-ins-link')?.click();
          return;
        }
        if (e.key === 'Enter' && !e.shiftKey) {
          const sel = window.getSelection();
          const blk = sel && sel.rangeCount ? findBlockAncestor(sel.anchorNode) : null;
          if (blk && blk.tagName === 'BLOCKQUOTE' && !blk.textContent.trim()) {
            e.preventDefault();
            document.execCommand('formatBlock', false, 'P');
            syncEditorToState();
          }
        }
        if (e.key === 'Escape' && shellEl?.classList.contains('is-expanded')) {
          shellEl.classList.remove('is-expanded');
          document.getElementById('btn-ed-expand')?.classList.remove('active');
        }
      });

      // Akıllı Yapıştırma: Word / Google Docs'tan kalın/liste/link korur, çöp stilleri temizler; ekran görüntüsü (Ctrl+V) fotoğraf olarak eklenir!
      editorEl.addEventListener('paste', async e => {
        const items = [...(e.clipboardData?.items || [])];
        const imgItem = items.find(it => it.type && it.type.startsWith('image/'));
        if (imgItem) {
          e.preventDefault();
          saveSelection();
          await insertPhotoFile(imgItem.getAsFile());
          return;
        }
        e.preventDefault();
        const rawHtml = e.clipboardData?.getData('text/html');
        if (rawHtml) {
          const parsed = new DOMParser().parseFromString(rawHtml, 'text/html');
          const cleaned = [...parsed.body.childNodes].map(cleanNode).join('');
          if (cleaned.trim()) {
            document.execCommand('insertHTML', false, cleaned);
            syncEditorToState();
            return;
          }
        }
        const plain = (e.clipboardData || window.clipboardData).getData('text/plain') || '';
        const htmlLines = plain.replace(/\r\n/g, '\n').split(/\n{2,}/).map(p => {
          const t = escAttr(p.trim()).replace(/\n/g, '<br>');
          return t ? `<p>${t}</p>` : '';
        }).filter(Boolean).join('');
        document.execCommand('insertHTML', false, htmlLines || escAttr(plain));
        syncEditorToState();
      });

      // Doğrudan editöre fotoğraf sürükle-bırak
      editorEl.addEventListener('dragover', e => {
        if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) {
          e.preventDefault();
          editorEl.classList.add('is-drop-target');
        }
      });
      editorEl.addEventListener('dragleave', () => editorEl.classList.remove('is-drop-target'));
      editorEl.addEventListener('drop', async e => {
        if (!e.dataTransfer || !e.dataTransfer.files?.length) return;
        const f = [...e.dataTransfer.files].find(x => x.type.startsWith('image/'));
        if (!f) return;
        e.preventDefault();
        e.stopPropagation();
        editorEl.classList.remove('is-drop-target');
        saveSelection();
        await insertPhotoFile(f);
      });

      document.getElementById('fc-toolbar')?.addEventListener('mousedown', e => {
        if (e.target.closest('button')) e.preventDefault();
      });

      const runCmd = (cmd, val) => {
        editorEl.focus();
        document.execCommand(cmd, false, val ?? null);
        updateToolbarActive();
        syncEditorToState();
      };
      const toggleBlockTag = targetTag => {
        editorEl.focus();
        const sel = window.getSelection();
        const blk = sel && sel.rangeCount ? findBlockAncestor(sel.anchorNode) : null;
        const nextTag = (blk && blk.tagName === targetTag.toUpperCase()) ? 'P' : targetTag.toUpperCase();
        document.execCommand('formatBlock', false, nextTag);
        updateToolbarActive();
        syncEditorToState();
      };

      document.getElementById('btn-fmt-b')?.addEventListener('click', () => runCmd('bold'));
      document.getElementById('btn-fmt-i')?.addEventListener('click', () => runCmd('italic'));
      document.getElementById('btn-fmt-u')?.addEventListener('click', () => runCmd('underline'));
      document.getElementById('btn-ins-h')?.addEventListener('click', () => toggleBlockTag('h3'));
      document.getElementById('btn-ins-ul')?.addEventListener('click', () => runCmd('insertUnorderedList'));
      document.getElementById('btn-ins-ol')?.addEventListener('click', () => runCmd('insertOrderedList'));
      document.getElementById('btn-ins-quote')?.addEventListener('click', () => toggleBlockTag('blockquote'));
      document.getElementById('btn-ins-hr')?.addEventListener('click', () => runCmd('insertHorizontalRule'));
      document.getElementById('btn-fmt-clear')?.addEventListener('click', () => {
        runCmd('removeFormat');
        runCmd('formatBlock', 'P');
      });
      document.getElementById('btn-ed-undo')?.addEventListener('click', () => runCmd('undo'));
      document.getElementById('btn-ed-redo')?.addEventListener('click', () => runCmd('redo'));

      // Gömülü Link Çubuğu (window.prompt yok!)
      document.getElementById('btn-ins-link')?.addEventListener('click', () => {
        saveSelection();
        if (!linkBar || !linkInp) return;
        linkBar.hidden = !linkBar.hidden;
        if (!linkBar.hidden) { linkInp.value = ''; linkInp.focus(); }
      });
      const applyInlineLink = () => {
        const raw = linkInp?.value.trim();
        if (linkBar) linkBar.hidden = true;
        if (!raw) return;
        restoreSelection();
        const safe = window.KUISGenerator.safeUrl(raw, 'https://ai.ku.edu.tr');
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed) {
          document.execCommand('insertHTML', false, `<a href="${escAttr(safe)}">${escAttr(raw)}</a>`);
        } else {
          document.execCommand('createLink', false, safe);
        }
        syncEditorToState();
      };
      document.getElementById('fc-link-apply')?.addEventListener('click', applyInlineLink);
      document.getElementById('fc-link-cancel')?.addEventListener('click', () => { if (linkBar) linkBar.hidden = true; restoreSelection(); });
      linkInp?.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); applyInlineLink(); }
        if (e.key === 'Escape') { if (linkBar) linkBar.hidden = true; restoreSelection(); }
      });

      // Geniş Odak Yazım Ekranı (⤢)
      document.getElementById('btn-ed-expand')?.addEventListener('click', e => {
        const expanded = shellEl?.classList.toggle('is-expanded');
        e.currentTarget.classList.toggle('active', Boolean(expanded));
        editorEl.focus();
      });

      const inlineImgInp = document.getElementById('fc-inline-img-file');
      document.getElementById('btn-ins-photo')?.addEventListener('click', () => {
        saveSelection();
        inlineImgInp?.click();
      });
      inlineImgInp?.addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        await insertPhotoFile(file);
        inlineImgInp.value = '';
      });
    }

    document.getElementById('btn-toggle-detail-lead')?.addEventListener('click', () => {
      c.showSummaryInDetail = !c.showSummaryInDetail;
      onDataChanged(true);
    });

    // Addon chips (açıkken tıklayınca kesin kapanır, kapalıyken açılır)
    const curChipOpen = { quote: showQuote, cite: showCite, link: showExtLink, btn: showBtnText, meta: showMeta, detailImg: showDetailImg };
    host.querySelectorAll('[data-chip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-chip');
        addons[k] = !curChipOpen[k];
        renderCardsPanel();
      });
    });
    host.querySelectorAll('[data-close-addon]').forEach(btn => {
      btn.addEventListener('click', () => {
        addons[btn.getAttribute('data-close-addon')] = false;
        renderCardsPanel();
      });
    });
    host.querySelectorAll('[data-clear-addon]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-clear-addon');
        addons[k] = false;
        if (k === 'quote') { c.quoteTr = ''; c.quoteEn = ''; c.quoteAuthorTr = ''; c.quoteAuthorEn = ''; }
        if (k === 'cite') { c.citationTr = ''; c.citationEn = ''; c.citationVenueTr = ''; c.citationVenueEn = ''; c.citationYear = ''; }
        if (k === 'link') { c.buttonUrl = ''; }
        if (k === 'detailImg') { c.detailImage = ''; }
        if (k === 'meta') { c.authorMetaTr = ''; c.authorMetaEn = ''; c.credit = ''; }
        onDataChanged(true);
      });
    });
  }

  // ---------------- TAB 3: ETKİNLİKLER (CLEAN LIST <-> FOCUSED EVENT) ----------------
  function renderEventsPanel() {
    const host = document.getElementById('panel-events');
    const isEn = lang === 'en';
    const singleMonths = MONTHS.slice(0, 12);
    const editingEvIdx = state.events.findIndex(e => e.id === activeEventId);

    if (editingEvIdx === -1) {
      activeEventId = null;
      const rows = state.events.map((ev, idx) => {
        const isTba = ev.dateMode === 'tba';
        const mObj = singleMonths.find(m => m.id === ev.monthId) || singleMonths[11];
        const dateBadge = isTba ? 'YAKINDA' : `${ev.day || '01'} ${mObj.shortTr}`;
        return `
        <div class="list-card" data-edit-ev="${escAttr(ev.id)}" draggable="true" data-drag-list="events" data-drag-idx="${idx}">
          <div class="list-thumb" style="font-size:10.5px;color:#cfe3f7">${escAttr(dateBadge)}</div>
          <div class="list-info">
            <div class="list-meta"><span class="dot navy"></span><span>${escAttr((isEn ? (ev.kindEn || ev.kindTr) : ev.kindTr) || 'Etkinlik')}</span></div>
            <div class="list-title">${escAttr((isEn ? (ev.titleEn || ev.titleTr) : ev.titleTr) || 'Başlıksız etkinlik')}</div>
          </div>
          <div class="list-actions">
            <button type="button" class="mini-btn" data-move-ev="${idx}:-1"${idx === 0 ? ' disabled' : ''}>${ICO.arrowUp}</button>
            <button type="button" class="mini-btn" data-move-ev="${idx}:1"${idx === state.events.length - 1 ? ' disabled' : ''}>${ICO.arrowDown}</button>
            <button type="button" class="mini-btn del" data-del-ev="${idx}">${ICO.x}</button>
          </div>
        </div>`;
      }).join('');

      host.innerHTML = `
        <div class="stack">
          <label class="switch-line">
            <span>Etkinlikler Bandını Göster</span>
            <input type="checkbox" id="f-showEvents"${state.showEvents !== false ? ' checked' : ''}>
          </label>

          ${state.showEvents !== false ? `
          ${rows}
          <button type="button" class="btn-add-block" id="btn-add-event">+ Yeni Etkinlik Ekle</button>

          <details class="quiet">
            <summary>Bölüm başlığı & tüm etkinlikler linki</summary>
            <div class="quiet-body">
              <div class="field">
                <span class="lbl">${isEn ? 'Bölüm Başlığı (EN)' : 'Bölüm Başlığı'}</span>
                <input type="text" id="f-eventsHeading" value="${escAttr(isEn ? state.eventsHeadingEn : state.eventsHeadingTr)}">
              </div>
              <div class="field">
                <span class="lbl">Tüm Etkinlikler Linki</span>
                <input type="url" id="f-allEventsUrl" value="${escAttr(isEn ? state.allEventsUrlEn : state.allEventsUrl)}">
              </div>
            </div>
          </details>` : ''}
        </div>
      `;

      document.getElementById('f-showEvents')?.addEventListener('change', e => { state.showEvents = e.target.checked; onDataChanged(true); });
      document.getElementById('f-eventsHeading')?.addEventListener('input', e => {
        if (isEn) state.eventsHeadingEn = e.target.value; else state.eventsHeadingTr = e.target.value;
        onDataChanged(false);
      });
      document.getElementById('f-allEventsUrl')?.addEventListener('input', e => {
        if (isEn) state.allEventsUrlEn = e.target.value; else state.allEventsUrl = e.target.value;
        onDataChanged(false);
      });

      host.querySelectorAll('[data-edit-ev]').forEach(el => {
        el.addEventListener('click', e => {
          if (e.target.closest('button')) return;
          activeEventId = el.getAttribute('data-edit-ev');
          renderEventsPanel();
        });
      });
      host.querySelectorAll('[data-move-ev]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const [iStr, dStr] = btn.getAttribute('data-move-ev').split(':');
          const i = +iStr, j = i + (+dStr);
          if (j < 0 || j >= state.events.length) return;
          [state.events[i], state.events[j]] = [state.events[j], state.events[i]];
          onDataChanged(true);
        });
      });
      host.querySelectorAll('[data-del-ev]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          pushUndoSnapshot();
          state.events.splice(+btn.getAttribute('data-del-ev'), 1);
          onDataChanged(true);
        });
      });

      document.getElementById('btn-add-event')?.addEventListener('click', () => {
        const id = 'e' + Date.now();
        state.events.push({
          id,
          dateMode: 'dated',
          day: '15',
          monthId: state.monthId.slice(0, 2) || '12',
          tbaLabelTr: 'YAKINDA',
          tbaLabelEn: 'SOON',
          kindTr: 'KUIS AI Talks',
          kindEn: 'KUIS AI Talks',
          titleTr: '',
          titleEn: '',
          subtitleTr: '',
          subtitleEn: '',
          buttonTr: 'Detay →',
          buttonEn: 'Details →',
          url: 'https://ai.ku.edu.tr/events/'
        });
        activeEventId = id;
        onDataChanged(true);
      });
      return;
    }

    // Focused Single Event Editor
    const ev = state.events[editingEvIdx];
    const isTba = ev.dateMode === 'tba';

    host.innerHTML = `
      <div class="focus-topbar">
        <button type="button" class="btn-back-list" id="btn-back-events">${ICO.arrowLeft}<span>Etkinlikler (${editingEvIdx + 1}/${state.events.length})</span></button>
      </div>

      <div class="stack">
        <div class="row cols-date">
          <div class="field">
            <span class="lbl">Tarih</span>
            <select data-efield="dateMode" data-rerender="1">
              <option value="dated"${!isTba ? ' selected' : ''}>Tarihli</option>
              <option value="tba"${isTba ? ' selected' : ''}>Yakında</option>
            </select>
          </div>
          ${!isTba ? `
          <div class="field">
            <span class="lbl">Gün</span>
            <input type="text" data-efield="day" value="${escAttr(ev.day || '05')}" maxlength="4">
          </div>
          <div class="field">
            <span class="lbl">Ay</span>
            <select data-efield="monthId">
              ${singleMonths.map(m => `<option value="${m.id}"${ev.monthId === m.id ? ' selected' : ''}>${m.tr}</option>`).join('')}
            </select>
          </div>` : `
          <div class="field">
            <span class="lbl">Sembol</span>
            <input type="text" data-efield="dayText" value="${escAttr(ev.dayText || '—')}" maxlength="4">
          </div>
          <div class="field">
            <span class="lbl">Etiket</span>
            <input type="text" data-efield="${isEn ? 'tbaLabelEn' : 'tbaLabelTr'}" value="${escAttr(isEn ? (ev.tbaLabelEn || 'SOON') : (ev.tbaLabelTr || 'YAKINDA'))}">
          </div>`}
        </div>

        <div class="field">
          <span class="lbl">${isEn ? 'Etkinlik Başlığı (EN)' : 'Etkinlik Başlığı'}</span>
          <input type="text" class="title-inp" data-efield="${isEn ? 'titleEn' : 'titleTr'}" value="${escAttr(isEn ? ev.titleEn : ev.titleTr)}" placeholder="Konuşma veya etkinlik adı...">
        </div>

        <div class="row cols-2">
          <div class="field">
            <span class="lbl">${isEn ? 'Tür (EN)' : 'Tür'}</span>
            <input type="text" data-efield="${isEn ? 'kindEn' : 'kindTr'}" value="${escAttr(isEn ? ev.kindEn : ev.kindTr)}" placeholder="KUIS AI Talks">
          </div>
          <div class="field">
            <span class="lbl">${isEn ? 'Buton Yazısı (EN)' : 'Buton Yazısı'}</span>
            <input type="text" data-efield="${isEn ? 'buttonEn' : 'buttonTr'}" value="${escAttr(isEn ? ev.buttonEn : ev.buttonTr)}" placeholder="Detay →">
          </div>
        </div>

        <div class="field">
          <span class="lbl">${isEn ? 'Konuşmacı / Detay (EN)' : 'Konuşmacı · Kurum'}</span>
          <input type="text" data-efield="${isEn ? 'subtitleEn' : 'subtitleTr'}" value="${escAttr(isEn ? ev.subtitleEn : ev.subtitleTr)}" placeholder="Prof. Dr. Ad Soyad · Üniversite">
        </div>

        <div class="field">
          <span class="lbl">Yönlendirme Linki</span>
          <input type="url" data-efield="url" value="${escAttr(ev.url || '')}" placeholder="https://ai.ku.edu.tr/events/...">
        </div>
      </div>
    `;

    document.getElementById('btn-back-events')?.addEventListener('click', () => {
      activeEventId = null;
      renderEventsPanel();
    });

    host.querySelectorAll('[data-efield]').forEach(inp => {
      const key = inp.getAttribute('data-efield');
      const rerender = inp.getAttribute('data-rerender') === '1';
      inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', () => {
        ev[key] = inp.value;
        onDataChanged(rerender);
      });
    });
  }

  // ---------------- TAB 4: AYARLAR ----------------
  function renderFooterPanel() {
    const host = document.getElementById('panel-footer');
    const f = state.footer || (state.footer = {});

    const toggles = [
      ['showIssueBadge', 'Üstte "Sayı" rozeti'],
      ['showLangSwitch', 'Üstte TR / EN dil geçişi'],
      ['showMonthNav', 'Ay çubuğunda önceki / sonraki okları'],
      ['showArchiveLink', 'Ay çubuğunda "Arşiv" linki'],
      ['showToc', '"Bu sayıda:" hızlı gezinme şeridi'],
      ['showSocial', 'Alt bilgide sosyal medya ikonları'],
      ['showFooterArchive', 'Alt bilgide "Bülten arşivi" linki'],
      ['showUnsubscribe', 'Alt bilgide "Abonelikten çık" linki'],
      ['showRelatedInDetail', 'Açılan sayfa altında "Diğer başlıklar"']
    ];

    host.innerHTML = `
      <div class="stack">
        <div class="field">
          <span class="lbl">Bülten Başlığı Hizası</span>
          <select id="f-titlePos">
            <option value="left"${state.titlePosition !== 'right' ? ' selected' : ''}>Solda</option>
            <option value="right"${state.titlePosition === 'right' ? ' selected' : ''}>Sağda</option>
          </select>
        </div>

        <div class="field">
          <span class="lbl">Göster / Gizle</span>
          <div class="stack" style="gap:6px">
            ${toggles.map(([key, label]) => `
            <label class="switch-line">
              <span>${label}</span>
              <input type="checkbox" data-stoggle="${key}"${state[key] !== false ? ' checked' : ''}>
            </label>`).join('')}
          </div>
        </div>

        <details class="quiet">
          <summary>Alt bilgi & sosyal medya linkleri</summary>
          <div class="quiet-body">
            <div class="field">
              <span class="lbl">Web Sitesi</span>
              <input type="url" id="f-webUrl" value="${escAttr(f.webUrl || '')}">
            </div>
            <div class="field">
              <span class="lbl">İletişim E-postası</span>
              <input type="text" id="f-email" value="${escAttr(f.email || '')}">
            </div>
            <div class="field">
              <span class="lbl">LinkedIn</span>
              <input type="url" id="f-linkedinUrl" value="${escAttr(f.linkedinUrl || '')}">
            </div>
            <div class="row cols-2">
              <div class="field">
                <span class="lbl">X (Twitter)</span>
                <input type="url" id="f-xUrl" value="${escAttr(f.xUrl || '')}">
              </div>
              <div class="field">
                <span class="lbl">Instagram</span>
                <input type="url" id="f-instagramUrl" value="${escAttr(f.instagramUrl || '')}">
              </div>
            </div>
            <div class="field">
              <span class="lbl">Abonelikten Çık Linki</span>
              <input type="text" id="f-unsubUrl" value="${escAttr(f.unsubscribeUrl || '')}">
            </div>
          </div>
        </details>
      </div>
    `;

    document.getElementById('f-titlePos')?.addEventListener('change', e => { state.titlePosition = e.target.value; onDataChanged(false); });

    host.querySelectorAll('[data-stoggle]').forEach(chk => {
      chk.addEventListener('change', () => {
        state[chk.getAttribute('data-stoggle')] = chk.checked;
        onDataChanged(false);
      });
    });

    [['f-webUrl', 'webUrl'], ['f-email', 'email'], ['f-linkedinUrl', 'linkedinUrl'], ['f-xUrl', 'xUrl'], ['f-instagramUrl', 'instagramUrl'], ['f-unsubUrl', 'unsubscribeUrl']]
      .forEach(([id, key]) => {
        document.getElementById(id)?.addEventListener('input', e => { f[key] = e.target.value; onDataChanged(false); });
      });
  }

  function renderAllPanels() {
    renderIssuePanel();
    renderCardsPanel();
    renderEventsPanel();
    renderFooterPanel();
  }

  // ---------------- NAVIGATION, LANGUAGE, FILE MENU & PREVIEW ----------------
  document.querySelectorAll('#editor-tabs .nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab');
      document.querySelectorAll('#editor-tabs .nav-tab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === activeTab));
      if (activeTab === 'issue' || activeTab === 'events') {
        previewDetailSlug = null;
        schedulePreview(true, { forceHome: true, scrollToAnchor: activeTab === 'events' ? 'etkinlikler' : null });
      } else if (activeTab !== 'cards' && previewDetailSlug) {
        previewDetailSlug = null;
        schedulePreview(true, { forceHome: true });
      } else if (activeTab === 'cards' && activeCardId && cardSubTab === 'page') {
        const card = state.cards.find(x => x.id === activeCardId);
        if (card && card.actionMode !== 'link') {
          previewDetailSlug = computeCardSlugById(activeCardId);
          schedulePreview(true);
        }
      }
    });
  });

  document.querySelectorAll('#global-lang-seg button').forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.getAttribute('data-glang');
      syncToolbarUI();
      renderAllPanels();
      schedulePreview(true);
    });
  });

  function syncToolbarUI() {
    document.querySelectorAll('#global-lang-seg button').forEach(b =>
      b.classList.toggle('active', b.getAttribute('data-glang') === lang));
    document.querySelectorAll('#preview-device-seg button').forEach(b =>
      b.classList.toggle('active', b.getAttribute('data-device') === previewDevice));

    const isMob = previewDevice === 'mobile' && window.innerWidth > 860;
    const deskShell = document.getElementById('desktop-shell');
    const phoneWrap = document.getElementById('phone-stage-wrap');
    if (deskShell) deskShell.hidden = isMob;
    if (phoneWrap) phoneWrap.hidden = !isMob;
    if (isMob) requestAnimationFrame(fitPhoneToStage);
  }

  window.addEventListener('resize', () => {
    const isNarrow = window.innerWidth <= 860;
    if (!isNarrow && document.body.classList.contains('mobile-show-preview')) {
      document.body.classList.remove('mobile-show-preview');
    }
    syncToolbarUI();
  });

  // Mobil Düzenle / Önizle geçişi
  document.querySelectorAll('#mobile-view-bar button').forEach(btn => {
    btn.addEventListener('click', () => {
      const showPrev = btn.getAttribute('data-mview') === 'preview';
      document.body.classList.toggle('mobile-show-preview', showPrev);
      document.querySelectorAll('#mobile-view-bar button').forEach(b =>
        b.classList.toggle('active', b === btn));
      if (showPrev) {
        syncToolbarUI();
        schedulePreview(true);
      }
    });
  });

  document.querySelectorAll('#preview-device-seg button').forEach(btn => {
    btn.addEventListener('click', () => {
      previewDevice = btn.getAttribute('data-device');
      syncToolbarUI();
      schedulePreview(true);
    });
  });

  // File dropdown menu
  const fileMenuBtn = document.getElementById('btn-file-menu');
  const fileDropdown = document.getElementById('file-dropdown');
  fileMenuBtn?.addEventListener('click', e => {
    e.stopPropagation();
    if (fileDropdown) fileDropdown.hidden = !fileDropdown.hidden;
  });
  document.addEventListener('click', () => { if (fileDropdown) fileDropdown.hidden = true; });

  function buildExportFilename(ext) {
    const meta = getMonthMeta(state);
    return `kuis-ai-bulten-sayi-${slugify(state.issueNumber || '1', '1')}-${slugify(meta.trTitle, 'bulten')}.${ext}`;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  document.getElementById('btn-export-html')?.addEventListener('click', () => {
    state.defaultTheme = 'light';
    const eksikEn = (window.KUISGenerator.findMissingEn || (() => []))(state);
    if (eksikEn.length) {
      const liste = eksikEn.slice(0, 12).map(x => '• ' + x).join('\n') + (eksikEn.length > 12 ? `\n… ve ${eksikEn.length - 12} alan daha` : '');
      if (!confirm(`${eksikEn.length} alanın İngilizcesi boş. EN sayfasında bu alanlar Türkçe görünecek:\n\n${liste}\n\nYine de indirilsin mi?`)) return;
    }
    const html = generateNewsletterHTML(state, A);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const sizeMB = blob.size / (1024 * 1024);
    if (sizeMB > 3.5) {
      if (!confirm(`Oluşturulan HTML dosyası ${sizeMB.toFixed(1)} MB boyutunda (çok sayıda yüksek görsel içeriyor). Yine de indirilsin mi?`)) return;
    }
    triggerDownload(blob, buildExportFilename('html'));
  });

  document.getElementById('btn-save-json')?.addEventListener('click', () => {
    triggerDownload(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' }), buildExportFilename('json'));
  });

  document.getElementById('btn-open-tab')?.addEventListener('click', () => {
    const html = generateNewsletterHTML(state, A, { previewLang: lang });
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    const useMobFrame = previewDevice === 'mobile' && window.innerWidth > 860;
    const activeFrame = document.getElementById(useMobFrame ? 'preview-frame-mobile' : 'preview-frame-desktop');
    const openSlug = previewDetailSlug || (activeFrame && frameOpenDetail.get(activeFrame)) || null;
    const hash = openSlug ? `#oku=${openSlug}` : '';
    window.open(url + hash, '_blank');
  });

  document.getElementById('btn-undo')?.addEventListener('click', performUndo);
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      if (undoStack.length) { e.preventDefault(); performUndo(); }
    }
  });

  document.getElementById('btn-reset')?.addEventListener('click', () => {
    if (!confirm('Örnek KUIS AI Bülten şablonuna sıfırlamak istiyor musunuz?')) return;
    pushUndoSnapshot();
    state = createDefaultState();
    openAddons = {};
    imgWarnings = {};
    activeCardId = null;
    cardSubTab = 'card';
    activeEventId = null;
    previewDetailSlug = null;
    onDataChanged(true, { forceHome: true });
  });

  const importInput = document.getElementById('import-file-input');
  document.getElementById('btn-import')?.addEventListener('click', () => importInput?.click());
  importInput?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (file.name.toLowerCase().endsWith('.json')) {
        const parsed = JSON.parse(text);
        if (!parsed || !Array.isArray(parsed.cards)) throw new Error('Geçersiz JSON taslağı');
        state = normalizeState(parsed);
      } else {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        const stateScript = doc.getElementById('kuis-bulten-state');
        if (stateScript) {
          const parsed = JSON.parse(stateScript.textContent);
          const resolveAsset = val => {
            if (typeof val === 'string' && val.startsWith('__DOM_ASSET__:')) {
              const key = val.slice('__DOM_ASSET__:'.length);
              const imgEl = doc.querySelector(`img[data-asset-key="${key}"]`);
              return imgEl ? (imgEl.getAttribute('src') || '') : '';
            }
            return val;
          };
          if (parsed.cover) parsed.cover.image = resolveAsset(parsed.cover.image);
          if (Array.isArray(parsed.cards)) {
            parsed.cards.forEach(c => {
              c.image = resolveAsset(c.image);
              c.detailImage = resolveAsset(c.detailImage);
              if (Array.isArray(c.inlineImages)) {
                c.inlineImages.forEach(im => { if (im) im.src = resolveAsset(im.src); });
              }
            });
          }
          state = normalizeState(parsed);
        } else {
          // Stüdyo öncesi eski arşiv HTML'leri için DOM'dan otomatik içe aktarma
          const legacyCards = [...doc.querySelectorAll('main.sheet article.card')];
          if (!legacyCards.length) {
            alert('Bu HTML dosyasında tanınabilir bülten içeriği bulunamadı.');
            importInput.value = '';
            return;
          }
          const txt = el => (el ? el.textContent.trim() : '');
          const base = createDefaultState();
          const issueText = txt(doc.querySelector('.tabs span'));
          const numMatch = issueText.match(/\d+/);
          if (numMatch) base.issueNumber = numMatch[0];

          const curMonthText = txt(doc.querySelector('.month .cur'));
          const yrMatch = curMonthText.match(/\b(20\d{2})\b/);
          if (yrMatch) base.year = yrMatch[1];
          const matchedM = MONTHS.find(m => curMonthText.toLocaleUpperCase('tr-TR').includes(m.trUpper));
          if (matchedM) { base.monthMode = 'preset'; base.monthId = matchedM.id; }
          else if (curMonthText) { base.monthMode = 'custom'; base.customPeriodTr = curMonthText; }

          const covEl = doc.querySelector('figure.cover');
          if (covEl) {
            base.cover.show = true;
            base.cover.image = covEl.querySelector('img')?.getAttribute('src') || base.cover.image;
            base.cover.titleTr = txt(covEl.querySelector('h1'));
            base.cover.topicsTr = txt(covEl.querySelector('.topics'));
          } else {
            base.cover.show = false;
          }

          base.cards = legacyCards.map((el, i) => {
            const tagEl = el.querySelector('.tag');
            const tagCls = tagEl ? tagEl.className : '';
            const tagColor = tagCls.includes('pub') ? 'blue' : tagCls.includes('evt') ? 'teal' : tagCls.includes('nav') ? 'navy' : 'red';
            const layout = el.closest('.pair') ? 'pair' : el.classList.contains('flip') ? 'side-right' : 'side-left';
            const moreEl = el.querySelector('a.more');
            const moreHref = moreEl?.getAttribute('href') || '';
            const isExt = /^https?:\/\//i.test(moreHref);
            return {
              id: 'imp-' + i + '-' + Date.now(),
              anchorId: el.id || '',
              layout,
              tagTr: txt(tagEl), tagEn: '',
              tagColor,
              image: el.querySelector('.media img')?.getAttribute('src') || '',
              detailImage: '', altTr: '', credit: txt(el.querySelector('.credit')),
              titleTr: txt(el.querySelector('h2')), titleEn: '',
              summaryTr: txt(el.querySelector('p.summary')), summaryEn: '',
              quoteTr: txt(el.querySelector('blockquote')?.childNodes[0]), quoteEn: '',
              quoteAuthorTr: txt(el.querySelector('blockquote cite')), quoteAuthorEn: '',
              citationTr: txt(el.querySelector('p.cite')), citationEn: '',
              citationVenueTr: '', citationVenueEn: '', citationYear: '',
              authorMetaTr: '', authorMetaEn: '',
              buttonTr: txt(moreEl) || 'Devamı →', buttonEn: '',
              actionMode: isExt ? 'link' : 'detail',
              fullContentTr: '', fullContentEn: '',
              buttonUrl: isExt ? moreHref : '',
              externalBtnTr: 'İlgili Bağlantıya Git →', externalBtnEn: 'Open External Link →'
            };
          });
          state = normalizeState(base);
        }
      }
      openAddons = {};
      imgWarnings = {};
      activeCardId = null;
      cardSubTab = 'card';
      activeEventId = null;
      previewDetailSlug = null;
      onDataChanged(true, { forceHome: true });
    } catch (err) {
      alert('Dosya okunurken hata oluştu: ' + err.message);
    }
    importInput.value = '';
  });

  // ---------------- SÜRÜKLE-BIRAK ----------------
  // a) Görsel alanlarına bilgisayardan dosya bırakma (tıklayıp seçmeyle aynı yol: ilgili file input'un change olayı)
  const DROP_TARGETS = { 'cover-dropzone': 'f-coverFile', 'fc-thumb-box': 'fc-file', 'fc-detail-drop': 'fc-detail-file' };
  const dropZoneOf = el => {
    if (!el || !el.closest) return null;
    for (const id in DROP_TARGETS) { const z = el.closest('#' + id); if (z) return z; }
    return null;
  };
  const clearDropMarks = () => document.querySelectorAll('.is-drop-target').forEach(z => z.classList.remove('is-drop-target'));
  const hasFiles = e => !!(e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files'));
  ['dragenter', 'dragover'].forEach(type => document.addEventListener(type, e => {
    if (!hasFiles(e)) return;
    e.preventDefault(); // görsel başka yere bırakılınca tarayıcı sayfadan çıkıp çalışmayı kaybetmesin
    clearDropMarks();
    const z = dropZoneOf(e.target);
    if (z) z.classList.add('is-drop-target');
    e.dataTransfer.dropEffect = z ? 'copy' : 'none';
  }));
  document.addEventListener('dragleave', e => { if (!e.relatedTarget) clearDropMarks(); });
  document.addEventListener('drop', e => {
    if (!hasFiles(e)) return;
    e.preventDefault();
    clearDropMarks();
    const z = dropZoneOf(e.target);
    const input = z && document.getElementById(DROP_TARGETS[z.id]);
    if (!input) return;
    const file = [...e.dataTransfer.files].find(f => f.type.startsWith('image/'));
    if (!file) { alert('Lütfen bir görsel dosyası bırakın (jpg, png, webp).'); return; }
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  // b) İçerik ve etkinlik listesinde kartları sürükleyerek sıralama (oklar da çalışmaya devam eder)
  let dragRow = null;
  document.addEventListener('dragstart', e => {
    const row = e.target.closest && e.target.closest('[data-drag-list]');
    if (!row) return;
    dragRow = { list: row.getAttribute('data-drag-list'), from: +row.getAttribute('data-drag-idx') };
    row.classList.add('is-dragging');
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', 'kuis-row'); } catch (err) {}
  });
  document.addEventListener('dragover', e => {
    if (!dragRow) return;
    const row = e.target.closest && e.target.closest('[data-drag-list]');
    if (!row || row.getAttribute('data-drag-list') !== dragRow.list) return;
    e.preventDefault();
    document.querySelectorAll('.drop-before, .drop-after').forEach(r => r.classList.remove('drop-before', 'drop-after'));
    const r = row.getBoundingClientRect();
    row.classList.add(e.clientY < r.top + r.height / 2 ? 'drop-before' : 'drop-after');
  });
  document.addEventListener('drop', e => {
    if (!dragRow) return;
    const row = e.target.closest && e.target.closest('[data-drag-list]');
    const arr = dragRow.list === 'cards' ? state.cards : state.events;
    if (row && row.getAttribute('data-drag-list') === dragRow.list) {
      e.preventDefault();
      const r = row.getBoundingClientRect();
      let to = +row.getAttribute('data-drag-idx') + (e.clientY < r.top + r.height / 2 ? 0 : 1);
      const from = dragRow.from;
      if (to > from) to -= 1;
      if (to !== from && from >= 0 && from < arr.length) {
        const [moved] = arr.splice(from, 1);
        arr.splice(to, 0, moved);
        dragRow = null;
        onDataChanged(true);
        return;
      }
    }
  });
  document.addEventListener('dragend', () => {
    dragRow = null;
    document.querySelectorAll('.is-dragging, .drop-before, .drop-after').forEach(r => r.classList.remove('is-dragging', 'drop-before', 'drop-after'));
  });

  renderAllPanels();
  syncToolbarUI();
  syncUndoButton();
  updatePreview();

  // IndexedDB'deki büyük taslak varsa açılışta senkronize et (localStorage sınırını aşan taslaklar için)
  idbLoadDraft().then(saved => {
    if (saved && Array.isArray(saved.cards)) {
      state = normalizeState(saved);
      renderAllPanels();
      schedulePreview(true);
    }
  });
})();
