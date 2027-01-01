/* ==========================================================================
   ذهب تالوين — Taliouine Gold Saffron E-Commerce Logic
   Pure Vanilla JS (Zero dependencies)
   ========================================================================== */

(function () {
  let STORE_CONFIG = {
    brandName: 'ذهب تالوين',
    brandSubtitle: 'زعفران حر 100%',
    currency: 'د.م',
    shippingFee: 25,
    freeShippingThreshold: 300,
    promoCode: 'TALIOUINE10',
    promoDiscountRate: 0.10,
    whatsappNumber: '212600000000', // عدّل الرقم برقم الواتساب الحقيقي ديالك
    email: 'contact@taliouinegold.ma',
    location: 'تالوين، إقليم تارودانت، المغرب',
    facebookUrl: '',
    fbPixelId: ''
  };

  let initializedPixelId = '';

  function initMetaPixel(pixelId) {
    const cleanId = String(pixelId || '').replace(/[^\d]/g, '');
    if (!cleanId || initializedPixelId === cleanId) return;
    initializedPixelId = cleanId;
    if (!window.fbq) {
      /* eslint-disable */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
    }
    window.fbq('init', cleanId);
    window.fbq('track', 'PageView');
  }

  function trackFbEvent(eventName, params) {
    if (typeof window.fbq === 'function' && initializedPixelId) {
      window.fbq('track', eventName, params || {});
    }
  }

  // Can be overridden by window.__SAFFRON_IMAGES__ in the self-contained preview artifact
  const IMG = window.__SAFFRON_IMAGES__ || {
    hero: 'assets/hero.jpg',
    negin: 'assets/negin.jpg',
    sargol: 'assets/sargol.jpg',
    gift: 'assets/gift.jpg',
    honey: 'assets/honey.jpg',
    tea: 'assets/tea.jpg',
    harvest: 'assets/harvest.jpg'
  };

  function resolveImage(path) {
    if (!path) return IMG.negin;
    if (window.__SAFFRON_IMAGES__) {
      const m = String(path).match(/assets\/([a-z0-9_-]+)\./i);
      if (m && IMG[m[1]]) return IMG[m[1]];
    }
    return path;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let PRODUCTS = [
    {
      id: 'negin-taliouine',
      title: 'زعفران تالوين الحر — فئة نغين',
      category: 'threads',
      categoryLabel: 'خيوط زعفران',
      origin: 'تالوين، تارودانت',
      rating: 4.9,
      reviews: 128,
      badge: 'الأكثر مبيعاً',
      badgeType: 'crimson',
      image: IMG.negin,
      shortDesc: 'خيوط حمراء طويلة وكاملة من حصاد 2026، مجففة طبيعياً ومفروزة يدوياً لأعلى تركيز لوني وعطري.',
      fullDesc: 'زعفران نغين (Negin) الفاخر من مرتفعات تالوين على علو يفوق 1400 متر. يتم قطف الأزهار عند الفجر وفصل المياسم الحمراء القرمزية يدوياً دون أجزاء صفراء، ما يمنحه قوة تلوين استثنائية ورائحة زكية.',
      specs: [
        ['الدرجة', 'الفئة الأولى — ISO 3632'],
        ['موسم الحصاد', 'أكتوبر / نونبر 2026'],
        ['التغليف', 'قنينة زجاجية محكمة الإغلاق بغطاء نحاسي'],
        ['الحفظ', 'صالح لمدة 24 شهراً بعيداً عن الضوء والرطوبة']
      ],
      variants: [
        { id: '1g', label: '1 غرام', price: 55, oldPrice: 65 },
        { id: '2g', label: '2 غرام', price: 105, oldPrice: 120 },
        { id: '5g', label: '5 غرام', price: 245, oldPrice: 285 },
        { id: '10g', label: '10 غرام', price: 460, oldPrice: 540 }
      ]
    },
    {
      id: 'sargol-royal',
      title: 'زعفران سرغول ملكي (أطراف حمراء)',
      category: 'threads',
      categoryLabel: 'خيوط زعفران',
      origin: 'تازناخت — الأطلس الصغير',
      rating: 5.0,
      reviews: 74,
      badge: 'درجة ملكية',
      badgeType: 'gold',
      image: IMG.sargol,
      shortDesc: 'أطراف حمراء قانية صافية 100% خالية تماماً من الأصفر، مثالية للضيافة الفاخرة والأطباق المغربية.',
      fullDesc: 'يُنتقى هذا الصنف بدقة من قمم خيوط الزعفران الحمراء فقط، ما يجعل غراماً واحداً يكفي لإعداد عشرات الأطباق بطعم عميق ولون ذهبي مشرق. يأتي في علبة نحاسية أنيقة مع ملقط دقيق.',
      specs: [
        ['النقاوة', '100% خيوط حمراء بدون سيقان صفراء'],
        ['قوة الكروسين', 'أكثر من 250 وحدة'],
        ['الاستعمال', 'الطاجين، الدجاج المحمر، البسطيلة، الشاي'],
        ['الإكسسوار', 'علبة معدنية مصقولة تحجب الضوء']
      ],
      variants: [
        { id: '1g', label: '1 غرام', price: 65, oldPrice: null },
        { id: '2g', label: '2 غرام', price: 125, oldPrice: 140 },
        { id: '5g', label: '5 غرام', price: 295, oldPrice: 330 }
      ]
    },
    {
      id: 'royal-gift-box',
      title: 'علبة هدايا ملكية خشبية',
      category: 'gifts',
      categoryLabel: 'علب هدايا',
      origin: 'صناعة تقليدية مغربية',
      rating: 4.9,
      reviews: 52,
      badge: 'مثالية للهدايا',
      badgeType: 'dark',
      image: IMG.gift,
      shortDesc: 'صندوق خشب الجوز مبطن بالمخمل يضم 5 غرام من الزعفران الحر ومهراز نحاسي تقليدي صغير.',
      fullDesc: 'هدية راقية للمناسبات، الأعراس، رمضان والزيارات العائلية. صندوق مصنوع يدوياً من خشب الجوز الداكن مزخرف بالنحاس، يحتوي على قنينة زجاجية بـ 5 غرامات من زعفران تالوين الحر ومهراز نحاسي لطحن الخيوط.',
      specs: [
        ['المحتوى', '5 غرام زعفران + مهراز نحاسي صغير'],
        ['الصندوق', 'خشب الجوز الطبيعي مبطن بالمخمل البيج'],
        ['الخدمة', 'إمكانية إضافة بطاقة إهداء باسم المهدى إليه'],
        ['التوصيل', 'توصيل مجاني لجميع مدن المغرب']
      ],
      variants: [
        { id: '5g-box', label: 'علبة 5غ كاملة', price: 490, oldPrice: 550 },
        { id: '10g-box', label: 'علبة 10غ فاخرة', price: 780, oldPrice: 890 }
      ]
    },
    {
      id: 'saffron-honey',
      title: 'عسل الزعفران الجبلي الحر',
      category: 'derived',
      categoryLabel: 'منتجات مشتقة',
      origin: 'مناحل تالوين وسوس',
      rating: 4.8,
      reviews: 61,
      badge: 'طبيعي 100%',
      badgeType: 'gold',
      image: IMG.honey,
      shortDesc: 'عسل طبيعي خام من أزهار الجبال منقوع بخيوط الزعفران الحر لرفع المناعة والطاقة.',
      fullDesc: 'مزيج متوازن بين عسل الأزهار الجبلية غير المبستر وخيوط زعفران تالوين الحر. يُترك لينتقع بهدوء لأسابيع حتى تتشرب قطرات العسل عطر الزعفران ولونه الذهبي الدافئ.',
      specs: [
        ['المكونات', 'عسل طبيعي خام + زعفران حر فقط'],
        ['بدون إضافات', 'خالٍ من السكر المضاف والمواد الحافظة'],
        ['الاستعمال', 'ملعقة صباحاً مع الفطور أو الشاي الدافئ'],
        ['التعبئة', 'قنينة زجاجية سداسية محكمة']
      ],
      variants: [
        { id: '250g', label: '250 غرام', price: 180, oldPrice: null },
        { id: '500g', label: '500 غرام', price: 330, oldPrice: 360 }
      ]
    },
    {
      id: 'saffron-mint-tea',
      title: 'شاي أخضر بالزعفران والنعناع اليابس',
      category: 'derived',
      categoryLabel: 'منتجات مشتقة',
      origin: 'خلطة ذهب تالوين',
      rating: 4.9,
      reviews: 43,
      badge: 'جديد الموسم',
      badgeType: 'crimson',
      image: IMG.tea,
      shortDesc: 'شاي أخضر مغربي رفيع ممزوج بخيوط الزعفران الحر وأوراق النعناع المجفف بلطف.',
      fullDesc: 'خلطة متناغمة تمنحك كوب أتاي مغربي أصيل بلمسة ملكية. لون ذهبي رائق ورائحة دافئة تهدئ الأعصاب وتضفي فخامة على جلسات المساء والضيافة.',
      specs: [
        ['الوزن الصافي', '120 غرام (يكفي لحوالي 30 براداً)'],
        ['المكونات', 'شاي أخضر ممتاز + نعناع يابس + زعفران حر'],
        ['التحضير', 'يُنقع 4 دقائق في ماء ساخن'],
        ['النكهة', 'عطرية منعشة بلمسة عسلية خفيفة']
      ],
      variants: [
        { id: '120g', label: '120 غرام', price: 95, oldPrice: null },
        { id: '240g', label: '240 غرام', price: 175, oldPrice: 190 }
      ]
    },
    {
      id: 'tasting-pack',
      title: 'باقة الحصاد والتذوق العائلية',
      category: 'gifts',
      categoryLabel: 'علب هدايا',
      origin: 'تعاونية تالوين',
      rating: 4.9,
      reviews: 39,
      badge: 'عرض توفير',
      badgeType: 'gold',
      image: IMG.harvest,
      shortDesc: 'تشكيلة تجمع بين نغين (2غ)، سرغول (1غ)، ودليل مطبوع لطرق النقع واختبار الجودة.',
      fullDesc: 'الاختيار الأمثل لمن يريد اكتشاف الفرق بين أصناف الزعفران المغربي الأصيل أو تجهيز مطبخه بمؤونة نقية تدوم طويلاً بسعر تفضيلي.',
      specs: [
        ['المحتوى', '2غ نغين + 1غ سرغول ملكي'],
        ['هدية مرفقة', 'بطاقة دليل اختبار الزعفران الحر'],
        ['المصدر', 'قطف مباشر من فلاحي تالوين'],
        ['التوصيل', 'توصيل سريع خلال 24-48 ساعة']
      ],
      variants: [
        { id: '3g-pack', label: 'باقة 3 غرام', price: 165, oldPrice: 195 },
        { id: '6g-pack', label: 'باقة 6 غرام', price: 310, oldPrice: 365 }
      ]
    }
  ];

  const AUTH_TESTS = [
    {
      id: 'water',
      tab: 'اختبار الماء الدافئ',
      title: 'أسهل اختبار فـ الدار: كأس ديال الماء الدافئ',
      desc: 'حط 4 أو 5 خيوط ديال الزعفران فـ كأس ديال ماء دافئ (ما يكونش مغلي بزاف) وخليهم 5 دقايق بلا تحريك، وشوف اللون كيفاش كيتبدل.',
      realTitle: 'زعفران حر (تالوين)',
      realText: 'الماء كيتلون بشوية بشوية لـ أصفر ذهبي صافي وشفاف. الخيوط كتبقى حمراء ومحتافضة بالشكل ديالها، وممكن تاخد حتى 10 دقايق باش تطلق اللون كامل.',
      realGradient: 'linear-gradient(90deg, #F5D77A, #EAB938, #DDA01E)',
      fakeTitle: 'زعفران مغشوش / صباغة',
      fakeText: 'الماء كيولي حمر أو برتقالي غامق فـ رمشة عين، وكتلقى اللون عكر. الخيوط كتبياض أو كتتشتت حيت غير مصبوغة بالملون الصناعي.',
      fakeGradient: 'linear-gradient(90deg, #D92B2B, #B5181D, #8F0E12)'
    },
    {
      id: 'aroma',
      tab: 'الرائحة والطعم',
      title: 'الفرق الكبير كيبان فـ الريحة والمذاق',
      desc: 'قرب القنينة أو دوق خيط واحد بين صباعك بعد ما ترطبو شوية. الزعفران الحر عندو توازن فريد ما كيتقلدش.',
      realTitle: 'زعفران حر (تالوين)',
      realText: 'رائحة قوية، دافئة ومركبة كتجمع بين العسل الحر والتبن الجاف والزهور. المذاق ديالو كيكون مرّ شوية (ماشي حلو نهائياً).',
      realGradient: 'linear-gradient(90deg, #C7963A, #A97724, #7D5313)',
      fakeTitle: 'زعفران مغشوش / صباغة',
      fakeText: 'إلى كان حلو، فـ غالباً زايدين لو السكر أو العسل باش يتقل الميزان. وإلى كانت ريحتو ضعيفة أو معدنية فـ راه قديم أو مغشوش.',
      fakeGradient: 'linear-gradient(90deg, #B8ABA0, #9B8D81, #7F7267)'
    },
    {
      id: 'shape',
      tab: 'الشكل والملمس',
      title: 'فحص الخيوط بالعين المجردة',
      desc: 'هز خيط واحد وشوف الطرف ديالو مزيان. شكل مياسم زهرة الزعفران طبيعياً مميز وصعب تقليدو.',
      realTitle: 'زعفران حر (تالوين)',
      realText: 'الخيط كيكون مقوص شوية وموسع بحال البوق (trompette) من واحد الطرف. الملمس ديالو جاف وكيتكسر إلا طويتيه، وبريقو طبيعي ماشي لامع بحال البلاستيك.',
      realGradient: 'linear-gradient(90deg, #A3242B, #8C1D24, #661217)',
      fakeTitle: 'زعفران مغشوش / صباغة',
      fakeText: 'خيوط مستقيمة أو متطابقة بحال خيط الخياطة، رطبة كتلوي بلا ما تتهرس، أو كتلقى فيها بزاف ديال الشوائب والعواد الصغار المصبوغين.',
      fakeGradient: 'linear-gradient(90deg, #C96A4B, #A44C34, #843A26)'
    }
  ];

  const RECIPES = [
    {
      num: '01',
      title: 'الطريقة الصحيحة للنقع قبل الطهي',
      summary: 'كيفاش تستافد من 100% من اللون والريحة بلا ما تضيع ولا خيط.',
      time: '15 دقيقة',
      steps: [
        'خذ الكمية المطلوبة (عادة 10 إلى 15 خيطاً لـ 4 أشخاص) واطحنها بخفة في مهراز نحاسي أو بين أصابعك.',
        'ضع المسحوق في كأس صغير وأضف عليه 3 ملاعق كبيرة من ماء دافئ (وليس مغلياً).',
        'اتركه منقوعاً لمدة 15 إلى 20 دقيقة حتى يصبح اللون ذهبياً عميقاً.',
        'أضف المنقوع في آخر 10 دقائق من الطهي للحفاظ على العطر الطيار للزعفران.'
      ]
    },
    {
      num: '02',
      title: 'أتاي مغربي ملكي بالزعفران',
      summary: 'براد دافئ وعطر للضيافة الفاخرة وأمسيات الشتاء.',
      time: '7 دقائق',
      steps: [
        'أعد الشاي الأخضر المغربي بالطريقة المعتادة وتخلص من التشليلة الأولى.',
        'أضف 6 إلى 8 خيوط من زعفران تالوين الحر داخل البراد مع أوراق النعناع.',
        'اتركه يرتاح فوق نار هادئة جداً دقيقة واحدة دون غليان قوي.',
        'صبه من الأعلى لتشكيل الرغوة الذهبية وقدمه مع التمر أو اللوز.'
      ]
    },
    {
      num: '03',
      title: 'الدجاج المحمر بالزعفران الحر',
      summary: 'سر الدغميرة الذهبية والمذاق ديال المناسبات المغربية.',
      time: 'ساعة ونصف',
      steps: [
        'امزج منقوع الزعفران الحر مع الثوم، السمن البلدي، سكين جبير، الإبزار ولب الحامض المصير.',
        'تبل الدجاج بالخليط واتركه يتشرب النكهات لساعتين على الأقل.',
        'اطهه على نار هادئة مع البصل والزيتون حتى تتكثف الدغميرة وتأخذ لوناً عنبرياً رائعاً.',
        'أضف رشّة خفيفة من منقوع الزعفران قبيل التقديم لإبراز الرائحة.'
      ]
    },
    {
      num: '04',
      title: 'حليب دافئ بالزعفران واللوز',
      summary: 'مشروب مسائي مهدئ يساعد على الاسترخاء والنوم المريح.',
      time: '5 دقائق',
      steps: [
        'سخن كوباً من الحليب الطبيعي (أو حليب اللوز) حتى يقترب من الغليان.',
        'أضف 5 خيوط زعفران حر ورشة صغيرة من الهيل أو القرفة حسب الرغبة.',
        'غطّ الكوب واتركه 4 دقائق حتى يأخذ لوناً أصفر دافئاً.',
        'حله بملعقة صغيرة من عسل الزعفران الجبلي واشربه دافئاً قبل النوم.'
      ]
    }
  ];

  const REVIEWS = [
    {
      name: 'فاطمة الزهراء ب.',
      city: 'الدار البيضاء',
      quote: 'تبارك الله ريحة الزعفران كتشَم غير كتفتح القنينة. جربت اختبار الماء الدافئ وعطاني لون ذهبي صافي وخيط نقي، رجعت طلبت علبة هدايا لماما.'
    },
    {
      name: 'يوسف أ.',
      city: 'مراكش',
      quote: 'تعامل محترم وتوصيل وصلني فـ 24 ساعة حتى لـ مراكش مع الدفع عند الاستلام. زعفران سرغول فعلاً ممتاز وفرق كبير على لي كيتباع فالسوق.'
    },
    {
      name: 'سلمى ر.',
      city: 'الرباط',
      quote: 'عسل الزعفران مع الفطور وليت مدمنة عليه، والتغليف راقي بزاف كيحمر الوجه إلا بغيتي تهديه لشي واحد عزيز عليك.'
    }
  ];

  // State
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';
  let activeAuthTab = AUTH_TESTS[0].id;
  let selectedVariants = {};
  PRODUCTS.forEach(p => { selectedVariants[p.id] = p.variants[0].id; });

  let cart = [];
  let appliedPromo = false;

  try {
    const saved = localStorage.getItem('taliouine_cart_v1');
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem('taliouine_cart_v1', JSON.stringify(cart));
    } catch (e) {}
  }

  function fmt(num) {
    return Number(num).toLocaleString('fr-MA');
  }

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === id);
  }

  function getVariant(product, variantId) {
    return product.variants.find(v => v.id === variantId) || product.variants[0];
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  // Render hero / auth images (ensures embedded base64 works in preview artifact)
  function hydrateStaticImages() {
    const heroImg = document.getElementById('hero-img');
    if (heroImg) heroImg.src = IMG.hero;
    const authImg = document.getElementById('auth-img');
    if (authImg) authImg.src = IMG.harvest;
  }

  // Render Products
  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    let list = PRODUCTS.filter(p => {
      if (p.visible === false) return false;
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const qOk = !q ||
        (p.title || '').toLowerCase().includes(q) ||
        (p.shortDesc || '').toLowerCase().includes(q) ||
        (p.origin || '').toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0));
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">
        <p>ما لقيناش منتجات كتطابق البحث ديالك.</p>
        <button class="btn btn-secondary btn-sm" id="reset-filters-btn">إظهار جميع المنتجات</button>
      </div>`;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          searchQuery = '';
          const si = document.getElementById('search-input');
          if (si) si.value = '';
          document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === 'all'));
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = list.map(p => {
      const activeVar = getVariant(p, selectedVariants[p.id]);
      const badgeCls = p.badgeType === 'crimson' ? 'crimson' : p.badgeType === 'gold' ? 'gold' : '';
      const imgSrc = resolveImage(p.image);
      const ratingVal = Number(p.rating || 5).toFixed(1);
      const reviewsVal = Number(p.reviews || 0);
      return `
        <article class="product-card" data-product-id="${escapeHtml(p.id)}">
          <div class="product-media" data-quickview="${escapeHtml(p.id)}">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.title)}" loading="lazy" />
            ${p.badge ? `<span class="product-badge ${badgeCls}">${escapeHtml(p.badge)}</span>` : ''}
            <button type="button" class="quick-view-chip" data-quickview="${escapeHtml(p.id)}">عرض التفاصيل</button>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${escapeHtml(p.origin)}</span>
              <span class="product-rating">★ ${ratingVal} (${reviewsVal})</span>
            </div>
            <h3 class="product-title">${escapeHtml(p.title)}</h3>
            <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
            <div class="variant-row" role="group" aria-label="اختر الوزن">
              ${(p.variants || []).map(v => `
                <button type="button"
                  class="variant-pill ${v.id === activeVar.id ? 'active' : ''}"
                  data-pid="${escapeHtml(p.id)}"
                  data-vid="${escapeHtml(v.id)}">${escapeHtml(v.label)}</button>
              `).join('')}
            </div>
            <div class="product-footer">
              <div class="price-block">
                <span class="price-current">${fmt(activeVar.price)}</span>
                <span class="price-currency">${escapeHtml(STORE_CONFIG.currency)}</span>
                ${activeVar.oldPrice ? `<span class="price-old">${fmt(activeVar.oldPrice)} ${escapeHtml(STORE_CONFIG.currency)}</span>` : ''}
              </div>
              <button type="button" class="add-btn" data-add="${escapeHtml(p.id)}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <span>أضف للسلة</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Render Authenticity Tester
  function renderAuthSection() {
    const tabsEl = document.getElementById('auth-tabs');
    const panelEl = document.getElementById('auth-panel');
    if (!tabsEl || !panelEl) return;

    tabsEl.innerHTML = AUTH_TESTS.map(t => `
      <button type="button" class="auth-tab ${t.id === activeAuthTab ? 'active' : ''}" data-auth="${t.id}">${t.tab}</button>
    `).join('');

    const cur = AUTH_TESTS.find(t => t.id === activeAuthTab) || AUTH_TESTS[0];
    panelEl.innerHTML = `
      <h3 class="auth-panel-title">${cur.title}</h3>
      <p class="auth-panel-desc">${cur.desc}</p>
      <div class="compare-grid">
        <div class="compare-box real">
          <h4>✓ ${cur.realTitle}</h4>
          <p>${cur.realText}</p>
          <div class="color-swatch-bar" style="background:${cur.realGradient};"></div>
        </div>
        <div class="compare-box fake">
          <h4>✕ ${cur.fakeTitle}</h4>
          <p>${cur.fakeText}</p>
          <div class="color-swatch-bar" style="background:${cur.fakeGradient};"></div>
        </div>
      </div>
    `;
  }

  // Render Recipes
  function renderRecipes() {
    const grid = document.getElementById('recipes-grid');
    if (!grid) return;
    grid.innerHTML = RECIPES.map((r, i) => `
      <article class="recipe-card" data-recipe="${i}" role="button" tabindex="0">
        <div class="recipe-num">${r.num}</div>
        <h3>${r.title}</h3>
        <p>${r.summary}</p>
        <span class="recipe-link">شوف الطريقة (${r.time}) ←</span>
      </article>
    `).join('');
  }

  // Render Reviews
  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;
    grid.innerHTML = REVIEWS.map(r => `
      <article class="review-card">
        <div class="review-stars" aria-label="5 نجوم">★★★★★</div>
        <p class="review-quote">"${r.quote}"</p>
        <div class="review-author">
          <div>
            <strong>${r.name}</strong>
            <span>${r.city}</span>
          </div>
          <span class="verified-tag">طلب مؤكد</span>
        </div>
      </article>
    `).join('');
  }

  // Cart Calculations
  function calcTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = appliedPromo ? Math.round(subtotal * STORE_CONFIG.promoDiscountRate) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = subtotal === 0 || afterDiscount >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.shippingFee;
    const total = afterDiscount + shipping;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const remainingFree = Math.max(0, STORE_CONFIG.freeShippingThreshold - afterDiscount);
    const freePct = Math.min(100, Math.round((afterDiscount / STORE_CONFIG.freeShippingThreshold) * 100));
    return { subtotal, discount, afterDiscount, shipping, total, itemCount, remainingFree, freePct };
  }

  function addToCart(productId, variantId, qty = 1) {
    const product = getProduct(productId);
    if (!product) return;
    const variant = getVariant(product, variantId || selectedVariants[productId]);
    const key = `${product.id}__${variant.id}`;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        productId: product.id,
        variantId: variant.id,
        title: product.title,
        variantLabel: variant.label,
        price: variant.price,
        image: resolveImage(product.image),
        qty
      });
    }
    saveCart();
    renderCart();
    showToast(`تضاف "${product.title}" للسلة`);
    trackFbEvent('AddToCart', {
      content_name: product.title,
      content_ids: [product.id],
      content_type: 'product',
      value: variant.price * qty,
      currency: 'MAD'
    });
  }

  function updateQty(key, delta) {
    const idx = cart.findIndex(i => i.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    cart = cart.filter(i => i.key !== key);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const { subtotal, discount, shipping, total, itemCount, remainingFree, freePct } = calcTotals();
    const countBadge = document.getElementById('cart-count');
    if (countBadge) countBadge.textContent = itemCount;

    const shipText = document.getElementById('shipping-text');
    const shipFill = document.getElementById('shipping-fill');
    if (shipText && shipFill) {
      if (subtotal === 0) {
        shipText.innerHTML = `توصيل مجاني لجميع مدن المغرب ابتداءً من <strong>${STORE_CONFIG.freeShippingThreshold} ${escapeHtml(STORE_CONFIG.currency)}</strong>`;
        shipFill.style.width = '0%';
      } else if (remainingFree === 0) {
        shipText.innerHTML = `<strong>مبروك!</strong> ربحتي التوصيل المجاني لطلبك.`;
        shipFill.style.width = '100%';
      } else {
        shipText.innerHTML = `زيد غير <strong>${fmt(remainingFree)} ${escapeHtml(STORE_CONFIG.currency)}</strong> باش تستافد من التوصيل المجاني!`;
        shipFill.style.width = `${freePct}%`;
      }
    }

    const body = document.getElementById('cart-items');
    if (!body) return;
    if (cart.length === 0) {
      body.innerHTML = `<div class="cart-empty">
        <p style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:6px;">السلة ديالك فارغة</p>
        <p style="font-size:13.5px;margin-bottom:16px;">اختار زعفران تالوين الحر أو عسل الزعفران باش تبدا الطلب ديالك.</p>
        <button type="button" class="btn btn-primary btn-sm" id="cart-shop-btn">تصفح المنتجات</button>
      </div>`;
      const btn = document.getElementById('cart-shop-btn');
      if (btn) btn.addEventListener('click', () => { closeAllOverlays(); location.hash = '#shop'; });
    } else {
      body.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${escapeHtml(resolveImage(item.image))}" alt="${escapeHtml(item.title)}" />
          <div>
            <h4 class="cart-item-title">${escapeHtml(item.title)}</h4>
            <div class="cart-item-variant">${escapeHtml(item.variantLabel)} • ${fmt(item.price)} ${escapeHtml(STORE_CONFIG.currency)}</div>
            <div class="cart-item-row">
              <div class="qty-control">
                <button type="button" data-qty-dec="${escapeHtml(item.key)}" aria-label="إنقاص">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc="${escapeHtml(item.key)}" aria-label="زيادة">+</button>
              </div>
              <strong>${fmt(item.price * item.qty)} ${escapeHtml(STORE_CONFIG.currency)}</strong>
              <button type="button" class="remove-item" data-remove="${escapeHtml(item.key)}">حذف</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    const subEl = document.getElementById('cart-subtotal');
    const shipEl = document.getElementById('cart-shipping');
    const discRow = document.getElementById('discount-row');
    const discLabel = document.getElementById('cart-discount-label');
    const discEl = document.getElementById('cart-discount');
    const totEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('open-checkout-btn');

    if (subEl) subEl.textContent = `${fmt(subtotal)} ${STORE_CONFIG.currency}`;
    if (shipEl) shipEl.textContent = shipping === 0 ? (subtotal === 0 ? `0 ${STORE_CONFIG.currency}` : 'مجاني') : `${fmt(shipping)} ${STORE_CONFIG.currency}`;
    if (discLabel) discLabel.textContent = `الخصم (${Math.round(STORE_CONFIG.promoDiscountRate * 100)}%)`;
    if (discRow && discEl) {
      discRow.style.display = discount > 0 ? 'flex' : 'none';
      discEl.textContent = `− ${fmt(discount)} ${STORE_CONFIG.currency}`;
    }
    if (totEl) totEl.textContent = `${fmt(total)} ${STORE_CONFIG.currency}`;
    if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
  }

  // Overlays / Drawers / Modals
  function closeAllOverlays() {
    document.getElementById('backdrop')?.classList.remove('open');
    document.getElementById('cart-drawer')?.classList.remove('open');
    document.getElementById('quickview-modal')?.classList.remove('open');
    document.getElementById('checkout-modal')?.classList.remove('open');
    document.getElementById('recipe-modal')?.classList.remove('open');
  }

  function openCart() {
    closeAllOverlays();
    document.getElementById('backdrop')?.classList.add('open');
    document.getElementById('cart-drawer')?.classList.add('open');
  }

  function openQuickView(productId) {
    const p = getProduct(productId);
    if (!p) return;
    let activeVid = selectedVariants[p.id];
    const body = document.getElementById('quickview-body');
    const modalTitle = document.getElementById('quickview-title');
    if (modalTitle) modalTitle.textContent = p.categoryLabel;

    function drawQV() {
      const v = getVariant(p, activeVid);
      const ratingVal = Number(p.rating || 5).toFixed(1);
      const reviewsVal = Number(p.reviews || 0);
      body.innerHTML = `
        <div class="quickview-grid">
          <img src="${escapeHtml(resolveImage(p.image))}" alt="${escapeHtml(p.title)}" />
          <div>
            <div class="product-meta" style="margin-bottom:4px;">
              <span>${escapeHtml(p.origin)}</span>
              <span class="product-rating">★ ${ratingVal} (${reviewsVal} تقييم)</span>
            </div>
            <h4 style="margin:0 0 8px;font-size:21px;font-weight:800;">${escapeHtml(p.title)}</h4>
            <p style="margin:0 0 12px;font-size:14px;color:var(--ink-secondary);">${escapeHtml(p.fullDesc || p.shortDesc)}</p>
            <div class="variant-row">
              ${(p.variants || []).map(item => `
                <button type="button" class="variant-pill ${item.id === v.id ? 'active' : ''}" data-qv-vid="${escapeHtml(item.id)}">${escapeHtml(item.label)}</button>
              `).join('')}
            </div>
            <ul class="detail-list">
              ${(p.specs || []).map(([k, val]) => `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(val)}</li>`).join('')}
            </ul>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div class="price-block">
                <span class="price-current" style="font-size:24px;">${fmt(v.price)}</span>
                <span class="price-currency">${escapeHtml(STORE_CONFIG.currency)}</span>
              </div>
              <button type="button" class="btn btn-primary" id="qv-add-btn">أضف للسلة — ${escapeHtml(v.label)}</button>
            </div>
          </div>
        </div>
      `;
      body.querySelectorAll('[data-qv-vid]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeVid = btn.dataset.qvVid;
          selectedVariants[p.id] = activeVid;
          renderProducts();
          drawQV();
        });
      });
      document.getElementById('qv-add-btn')?.addEventListener('click', () => {
        addToCart(p.id, activeVid, 1);
        openCart();
      });
    }

    drawQV();
    closeAllOverlays();
    document.getElementById('backdrop')?.classList.add('open');
    document.getElementById('quickview-modal')?.classList.add('open');
  }

  function openRecipeModal(index) {
    const r = RECIPES[index];
    if (!r) return;
    document.getElementById('recipe-modal-title').textContent = r.title;
    document.getElementById('recipe-modal-body').innerHTML = `
      <p style="margin:0 0 10px;color:var(--muted);font-size:14px;">المدة التقريبية: <strong style="color:var(--crimson);">${r.time}</strong></p>
      <p style="margin:0 0 14px;font-size:15px;">${r.summary}</p>
      <h4 style="margin:0 0 8px;font-size:15px;color:var(--ink);">خطوات التحضير:</h4>
      <ol class="recipe-steps">
        ${r.steps.map(s => `<li>${s}</li>`).join('')}
      </ol>
      <div style="margin-top:20px;text-align:center;">
        <button type="button" class="btn btn-primary btn-sm" id="recipe-shop-btn">تسوق زعفران تالوين الحر</button>
      </div>
    `;
    document.getElementById('recipe-shop-btn')?.addEventListener('click', () => {
      closeAllOverlays();
      location.hash = '#shop';
    });
    closeAllOverlays();
    document.getElementById('backdrop')?.classList.add('open');
    document.getElementById('recipe-modal')?.classList.add('open');
  }

  function openCheckout() {
    if (cart.length === 0) return;
    const { total, shipping, discount } = calcTotals();
    const body = document.getElementById('checkout-body');
    const summaryItems = cart.map(i => `${i.title} (${i.variantLabel}) × ${i.qty}`).join('، ');

    body.innerHTML = `
      <div class="cod-note">
        <strong>الدفع عند الاستلام (Cash on Delivery):</strong> ما تخلص والو دابا — كتخلص حتى كيوصلك الطلب وتفحصو بين يديك.
      </div>
      <div style="background:var(--surface-warm);border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:18px;font-size:13.5px;">
        <div style="color:var(--muted);margin-bottom:4px;">ملخص الطلب:</div>
        <div style="font-weight:600;color:var(--ink);margin-bottom:6px;">${summaryItems}</div>
        <div style="display:flex;justify-content:space-between;border-top:1px solid var(--border);padding-top:6px;">
          <span>المجموع مع التوصيل (${shipping === 0 ? 'مجاني' : fmt(shipping) + ' د.م'}${discount > 0 ? ' بعد الخصم' : ''}):</span>
          <strong style="color:var(--crimson);font-size:16px;">${fmt(total)} ${STORE_CONFIG.currency}</strong>
        </div>
      </div>
      <form id="checkout-form" novalidate>
        <div class="form-grid">
          <div class="form-group">
            <label for="co-name">الاسم الكامل *</label>
            <input id="co-name" type="text" placeholder="مثال: أمين العلمي" required />
          </div>
          <div class="form-group">
            <label for="co-phone">رقم الهاتف *</label>
            <input id="co-phone" type="tel" dir="ltr" placeholder="06 XX XX XX XX" required />
          </div>
          <div class="form-group">
            <label for="co-city">المدينة *</label>
            <select id="co-city" required>
              <option value="">اختر المدينة...</option>
              <option>الدار البيضاء</option>
              <option>الرباط</option>
              <option>مراكش</option>
              <option>طنجة</option>
              <option>فاس</option>
              <option>أكادير</option>
              <option>مكناس</option>
              <option>وجدة</option>
              <option>تطوان</option>
              <option>القنيطرة</option>
              <option>سلا</option>
              <option>مدينة أخرى</option>
            </select>
          </div>
          <div class="form-group">
            <label for="co-note">ملاحظة / بطاقة إهداء (اختياري)</label>
            <input id="co-note" type="text" placeholder="توقيت مناسب للتوصيل..." />
          </div>
          <div class="form-group full">
            <label for="co-address">العنوان الكامل *</label>
            <textarea id="co-address" rows="2" placeholder="الحي، الشارع، رقم العمارة أو المنزل..." required></textarea>
          </div>
        </div>
        <div class="form-error" id="co-error"></div>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:8px;">
          تأكيد الطلب — ${fmt(total)} ${STORE_CONFIG.currency}
        </button>
      </form>
    `;

    document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);
    closeAllOverlays();
    document.getElementById('backdrop')?.classList.add('open');
    document.getElementById('checkout-modal')?.classList.add('open');
    trackFbEvent('InitiateCheckout', { value: total, currency: 'MAD' });
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('co-name').value.trim();
    const phoneRaw = document.getElementById('co-phone').value.replace(/\s+/g, '');
    const city = document.getElementById('co-city').value.trim();
    const address = document.getElementById('co-address').value.trim();
    const note = document.getElementById('co-note').value.trim();
    const errEl = document.getElementById('co-error');

    if (name.length < 3) {
      errEl.textContent = 'المرجو إدخال الاسم الكامل ديالك.';
      return;
    }
    if (!/^(0[567]\d{8}|\+212[567]\d{8})$/.test(phoneRaw)) {
      errEl.textContent = 'المرجو إدخال رقم هاتف مغربي صحيح (مثال: 0612345678).';
      return;
    }
    if (!city) {
      errEl.textContent = 'المرجو اختيار المدينة.';
      return;
    }
    if (address.length < 6) {
      errEl.textContent = 'المرجو كتابة عنوان التوصيل بشكل واضح.';
      return;
    }
    errEl.textContent = '';

    const { total, shipping, discount } = calcTotals();
    trackFbEvent('Purchase', { value: total, currency: 'MAD' });
    const orderRef = 'TG-' + Math.floor(1000 + Math.random() * 9000);
    const lines = cart.map(i => `• ${i.title} (${i.variantLabel}) × ${i.qty} = ${fmt(i.price * i.qty)} د.م`).join('\n');
    const waText = [
      `السلام عليكم، هاد هو الطلب ديالي من متجر ${STORE_CONFIG.brandName}:`,
      `رقم الطلب: ${orderRef}`,
      `الاسم: ${name}`,
      `الهاتف: ${phoneRaw}`,
      `المدينة: ${city}`,
      `العنوان: ${address}`,
      note ? `ملاحظة: ${note}` : '',
      '',
      'المنتجات:',
      lines,
      discount > 0 ? `الخصم (${STORE_CONFIG.promoCode}): -${fmt(discount)} د.م` : '',
      `التوصيل: ${shipping === 0 ? 'مجاني' : fmt(shipping) + ' د.م'}`,
      `المجموع عند الاستلام: ${fmt(total)} د.م`
    ].filter(Boolean).join('\n');

    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

    // Clear cart
    cart = [];
    appliedPromo = false;
    saveCart();
    renderCart();

    const body = document.getElementById('checkout-body');
    body.innerHTML = `
      <div class="order-success">
        <div class="success-circle">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h4 style="margin:0 0 4px;font-size:22px;font-weight:800;">توصّلنا بالطلب ديالك بنجاح!</h4>
        <p style="margin:0;color:var(--muted);font-size:14px;">ها هو مرجع الطلب التجريبي (تقدر تصيفطو مباشرة عبر واتساب لتأكيده):</p>
        <div class="order-ref">${orderRef}</div>
        <div style="text-align:right;background:var(--surface-warm);border:1px solid var(--border);border-radius:12px;padding:12px 14px;font-size:13.5px;margin-bottom:18px;white-space:pre-line;color:var(--ink-secondary);">${waText}</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn whatsapp-btn btn-sm">إرسال الطلب عبر واتساب</a>
          <button type="button" class="btn btn-secondary btn-sm" id="copy-order-btn">نسخ تفاصيل الطلب</button>
          <button type="button" class="btn btn-primary btn-sm" id="done-order-btn">الرجوع للمتجر</button>
        </div>
      </div>
    `;
    document.getElementById('copy-order-btn')?.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(waText).then(() => showToast('تم نسخ تفاصيل الطلب!'));
      } else {
        showToast('تفاصيل الطلب جاهزة فوق.');
      }
    });
    document.getElementById('done-order-btn')?.addEventListener('click', closeAllOverlays);
  }

  // Event Delegation
  function bindEvents() {
    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.cat;
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t === tab));
        renderProducts();
      });
    });

    // Search
    document.getElementById('search-input')?.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderProducts();
    });

    // Sort
    document.getElementById('sort-select')?.addEventListener('change', e => {
      sortBy = e.target.value;
      renderProducts();
    });

    // Product grid delegation
    document.getElementById('product-grid')?.addEventListener('click', e => {
      const varBtn = e.target.closest('.variant-pill');
      if (varBtn) {
        selectedVariants[varBtn.dataset.pid] = varBtn.dataset.vid;
        renderProducts();
        return;
      }
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        const pid = addBtn.dataset.add;
        addToCart(pid, selectedVariants[pid], 1);
        addBtn.classList.add('added');
        const span = addBtn.querySelector('span');
        if (span) span.textContent = 'تمت الإضافة ✓';
        setTimeout(() => {
          addBtn.classList.remove('added');
          if (span) span.textContent = 'أضف للسلة';
        }, 1200);
        return;
      }
      const qv = e.target.closest('[data-quickview]');
      if (qv) {
        openQuickView(qv.dataset.quickview);
      }
    });

    // Auth tabs
    document.getElementById('auth-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-auth]');
      if (!btn) return;
      activeAuthTab = btn.dataset.auth;
      renderAuthSection();
    });

    // Recipes
    document.getElementById('recipes-grid')?.addEventListener('click', e => {
      const card = e.target.closest('[data-recipe]');
      if (card) openRecipeModal(Number(card.dataset.recipe));
    });

    // Cart button & close controls
    document.getElementById('open-cart-btn')?.addEventListener('click', openCart);
    document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-overlay]').forEach(btn => btn.addEventListener('click', closeAllOverlays));

    // Cart drawer delegation
    document.getElementById('cart-items')?.addEventListener('click', e => {
      const inc = e.target.closest('[data-qty-inc]');
      if (inc) return updateQty(inc.dataset.qtyInc, 1);
      const dec = e.target.closest('[data-qty-dec]');
      if (dec) return updateQty(dec.dataset.qtyDec, -1);
      const rem = e.target.closest('[data-remove]');
      if (rem) return removeItem(rem.dataset.remove);
    });

    // Promo code
    document.getElementById('promo-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('promo-input');
      const code = (input?.value || '').trim().toUpperCase();
      const expected = String(STORE_CONFIG.promoCode || '').trim().toUpperCase();
      if (expected && code === expected) {
        appliedPromo = true;
        renderCart();
        showToast(`تم تفعيل كود الخصم: −${Math.round(STORE_CONFIG.promoDiscountRate * 100)}%!`);
      } else {
        showToast(`كود غير صالح. جرّب: ${STORE_CONFIG.promoCode}`);
      }
    });

    // Checkout button
    document.getElementById('open-checkout-btn')?.addEventListener('click', openCheckout);

    // Mobile menu
    const menuBtn = document.getElementById('menu-toggle-btn');
    const mobileNav = document.getElementById('mobile-nav');
    menuBtn?.addEventListener('click', () => {
      mobileNav?.classList.toggle('open');
    });
    mobileNav?.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });

    // Esc key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  function applyStoreConfig() {
    const pct = Math.round((STORE_CONFIG.promoDiscountRate || 0) * 100);
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el && txt !== undefined && txt !== null) el.textContent = txt;
    };
    setText('ann-threshold', `${STORE_CONFIG.freeShippingThreshold} ${STORE_CONFIG.currency}`);
    setText('ann-discount', `${pct}%`);
    setText('ann-promo', STORE_CONFIG.promoCode);
    setText('brand-name', STORE_CONFIG.brandName);
    setText('brand-sub', STORE_CONFIG.brandSubtitle || 'زعفران حر 100%');
    setText('trust-free-shipping', `مجاني ابتداءً من ${STORE_CONFIG.freeShippingThreshold} ${STORE_CONFIG.currency}`);
    setText('footer-brand-name', STORE_CONFIG.brandName);
    setText('footer-copy-brand', STORE_CONFIG.brandName);
    setText('footer-free-shipping', `توصيل مجاني فوق ${STORE_CONFIG.freeShippingThreshold} ${STORE_CONFIG.currency}`);
    if (STORE_CONFIG.location) setText('footer-location', `الموقع: ${STORE_CONFIG.location}`);
    if (STORE_CONFIG.whatsappNumber) {
      const cleanWa = String(STORE_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
      setText('footer-whatsapp', `واتساب: +${cleanWa}`);
      const waFloat = document.getElementById('floating-whatsapp');
      if (waFloat && cleanWa) {
        const msg = encodeURIComponent(`السلام عليكم، بغيت نستفسر على منتجات ${STORE_CONFIG.brandName || 'ذهب تالوين'}`);
        waFloat.href = `https://wa.me/${cleanWa}?text=${msg}`;
      }
    }
    if (STORE_CONFIG.email) setText('footer-email', STORE_CONFIG.email);

    const fbItem = document.getElementById('footer-facebook-item');
    const fbLink = document.getElementById('footer-facebook-link');
    const rawFb = String(STORE_CONFIG.facebookUrl || '').trim();
    if (fbItem && fbLink) {
      if (/^https?:\/\//i.test(rawFb)) {
        fbLink.href = rawFb;
        fbItem.style.display = 'list-item';
      } else {
        fbItem.style.display = 'none';
      }
    }

    if (STORE_CONFIG.fbPixelId) {
      initMetaPixel(STORE_CONFIG.fbPixelId);
    }

    const promoInput = document.getElementById('promo-input');
    if (promoInput) promoInput.placeholder = `كود الخصم (${STORE_CONFIG.promoCode})`;
  }

  function syncSelectedVariants() {
    PRODUCTS.forEach(p => {
      if (!p.variants || p.variants.length === 0) return;
      const cur = selectedVariants[p.id];
      if (!cur || !p.variants.some(v => v.id === cur)) {
        selectedVariants[p.id] = p.variants[0].id;
      }
    });
  }

  function applyLoadedData(data) {
    if (!data || typeof data !== 'object') return;
    if (data.config && typeof data.config === 'object') {
      STORE_CONFIG = { ...STORE_CONFIG, ...data.config };
    }
    if (Array.isArray(data.products) && data.products.length > 0) {
      PRODUCTS = data.products;
    }
    syncSelectedVariants();
    applyStoreConfig();
    renderProducts();
    renderCart();
  }

  function showPreviewBanner() {
    if (document.getElementById('admin-preview-banner')) return;
    const bar = document.createElement('div');
    bar.id = 'admin-preview-banner';
    bar.style.cssText = 'background:#2D6247;color:#fff;padding:10px 16px;text-align:center;font-size:13.5px;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;';
    bar.innerHTML = `
      <span><strong>وضع المعاينة:</strong> كتشوف دابا التعديلات لي درتي فـ لوحة الإدارة (مزال ما تنشراتش للزبناء).</span>
      <a href="admin.html" style="background:#fff;color:#1F1916;padding:4px 12px;border-radius:999px;font-weight:700;font-size:12.5px;">الرجوع للوحة الإدارة</a>
    `;
    document.body.prepend(bar);
  }

  async function loadStoreData() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === '1') {
      try {
        const draft = localStorage.getItem('taliouine_admin_draft_v1');
        if (draft) {
          applyLoadedData(JSON.parse(draft));
          showPreviewBanner();
          return;
        }
      } catch (e) {}
    }

    try {
      const res = await fetch(`store-data.json?v=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        applyLoadedData(json);
      }
    } catch (e) {
      // Fallback gracefully to embedded defaults (e.g. file:// mode)
    }
  }

  // Initialize
  hydrateStaticImages();
  applyStoreConfig();
  renderProducts();
  renderAuthSection();
  renderRecipes();
  renderReviews();
  renderCart();
  bindEvents();
  loadStoreData();
})();
