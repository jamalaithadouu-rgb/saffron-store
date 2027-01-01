/* ==========================================================================
   ذهب تالوين — Admin Panel Logic
   Simple Arabic/Darija product, price & store manager
   ========================================================================== */

(function () {
  const DRAFT_KEY = 'taliouine_admin_draft_v1';
  const GH_CFG_KEY = 'taliouine_gh_cfg_v1';

  const CATEGORY_LABELS = {
    threads: 'خيوط زعفران',
    gifts: 'علب هدايا',
    derived: 'منتجات مشتقة'
  };

  const PRESET_IMAGES = [
    { path: 'assets/negin.jpg', label: 'زعفران نغين' },
    { path: 'assets/sargol.jpg', label: 'زعفران سرغول' },
    { path: 'assets/gift.jpg', label: 'علبة هدايا' },
    { path: 'assets/honey.jpg', label: 'عسل الزعفران' },
    { path: 'assets/tea.jpg', label: 'شاي بالزعفران' },
    { path: 'assets/harvest.jpg', label: 'حصاد تالوين' },
    { path: 'assets/hero.jpg', label: 'صورة رئيسية' }
  ];

  let liveData = null;
  let draftData = null;
  let searchQuery = '';
  let catFilter = 'all';

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftData));
    } catch (e) {
      showToast('تنبيه: مساحة التخزين المحلية ممتلئة (جرب تصغر حجم الصورة).');
    }
    updatePublishStatusUI();
  }

  function hasUnsavedChanges() {
    if (!liveData || !draftData) return false;
    return JSON.stringify(liveData) !== JSON.stringify(draftData);
  }

  function updatePublishStatusUI() {
    const bar = document.getElementById('publish-bar');
    const title = document.getElementById('publish-status-title');
    const sub = document.getElementById('publish-status-sub');
    const resetBtn = document.getElementById('reset-draft-btn');
    const dirty = hasUnsavedChanges();

    if (bar) bar.classList.toggle('has-changes', dirty);
    if (title) {
      title.textContent = dirty
        ? 'عندك تعديلات جديدة مزال ما تنشراتش للزبناء'
        : 'بيانات المتجر متطابقة مع النسخة المنشورة حالياً';
    }
    if (sub) {
      sub.textContent = dirty
        ? 'تقدر تعاين التعديلات دابا، ومن بعد اضغط على "نشر التعديلات على الموقع" أو حمل ملف JSON.'
        : 'بدل أي ثمن أو اسم منتج لتحت، وكلشي كيتحفظ تلقائياً كمسودة قبل النشر.';
    }
    if (resetBtn) resetBtn.disabled = !dirty;
  }

  // Render Products List
  function renderProductsList() {
    const container = document.getElementById('admin-products-list');
    if (!container || !draftData) return;

    const q = searchQuery.trim().toLowerCase();
    const list = draftData.products.filter(p => {
      const catOk = catFilter === 'all' || p.category === catFilter;
      const qOk = !q ||
        (p.title || '').toLowerCase().includes(q) ||
        (p.shortDesc || '').toLowerCase().includes(q) ||
        (p.origin || '').toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (list.length === 0) {
      container.innerHTML = `
        <div class="admin-card" style="text-align:center;">
          <p style="margin:0 0 12px;color:var(--muted);">ما كاين حتى منتج كيطابق هاد البحث.</p>
          <button type="button" class="btn btn-primary btn-sm" id="empty-add-btn">+ إضافة منتج جديد</button>
        </div>
      `;
      document.getElementById('empty-add-btn')?.addEventListener('click', openNewProduct);
      return;
    }

    const currency = draftData.config?.currency || 'د.م';

    container.innerHTML = list.map(p => {
      const isVisible = p.visible !== false;
      const catLabel = CATEGORY_LABELS[p.category] || p.categoryLabel || 'منتج';
      const variants = Array.isArray(p.variants) && p.variants.length > 0
        ? p.variants
        : [{ id: 'default', label: 'قياسي', price: 0, oldPrice: null }];

      return `
        <article class="admin-product-card ${isVisible ? '' : 'is-hidden'}" data-pid="${escapeHtml(p.id)}">
          <div class="admin-product-top">
            <div class="admin-product-info">
              <img class="admin-product-thumb" src="${escapeHtml(p.image || 'assets/negin.jpg')}" alt="${escapeHtml(p.title)}" />
              <div>
                <h3 class="admin-product-name">${escapeHtml(p.title)}</h3>
                <div class="admin-product-meta">
                  <span class="meta-chip">${escapeHtml(catLabel)}</span>
                  ${p.badge ? `<span class="meta-chip" style="background:var(--crimson-soft);color:var(--crimson);">${escapeHtml(p.badge)}</span>` : ''}
                  <span>${escapeHtml(p.origin || '')}</span>
                  ${!isVisible ? `<span class="meta-chip" style="background:#eee;color:#555;">مخفي من المتجر</span>` : ''}
                </div>
              </div>
            </div>

            <div class="admin-product-actions">
              <label class="toggle-label" title="إظهار أو إخفاء المنتج في المتجر">
                <input type="checkbox" data-toggle-visible="${escapeHtml(p.id)}" ${isVisible ? 'checked' : ''} />
                <span>${isVisible ? 'ظاهر في المتجر' : 'مخفي'}</span>
              </label>
              <button type="button" class="btn btn-secondary btn-sm" data-edit-product="${escapeHtml(p.id)}">تعديل التفاصيل</button>
              <button type="button" class="btn btn-secondary btn-sm" data-duplicate-product="${escapeHtml(p.id)}">نسخ</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-delete-product="${escapeHtml(p.id)}">حذف</button>
            </div>
          </div>

          <div class="variants-box">
            <div class="variants-box-head">
              <span class="variants-box-title">الأوزان والأثمنة السريعة (${escapeHtml(currency)})</span>
              <button type="button" class="btn btn-secondary btn-sm" data-add-variant="${escapeHtml(p.id)}">+ إضافة وزن / خيار</button>
            </div>
            <div class="variant-rows">
              ${variants.map((v, vIdx) => `
                <div class="variant-edit-row">
                  <div class="field-mini">
                    <label>الوزن / الخيار</label>
                    <input type="text" value="${escapeHtml(v.label)}" data-var-field="label" data-pid="${escapeHtml(p.id)}" data-vidx="${vIdx}" />
                  </div>
                  <div class="field-mini">
                    <label>السعر الحالي (${escapeHtml(currency)})</label>
                    <input type="number" min="0" step="1" value="${Number(v.price ?? 0)}" data-var-field="price" data-pid="${escapeHtml(p.id)}" data-vidx="${vIdx}" />
                  </div>
                  <div class="field-mini">
                    <label>السعر القديم (اختياري)</label>
                    <input type="number" min="0" step="1" placeholder="بلا تخفيض" value="${v.oldPrice ? Number(v.oldPrice) : ''}" data-var-field="oldPrice" data-pid="${escapeHtml(p.id)}" data-vidx="${vIdx}" />
                  </div>
                  <button type="button" class="icon-danger-btn" title="حذف هذا الوزن" data-del-variant="${escapeHtml(p.id)}" data-vidx="${vIdx}" ${variants.length <= 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>×</button>
                </div>
              `).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Render Settings Form
  function renderSettingsForm() {
    if (!draftData?.config) return;
    const c = draftData.config;
    const map = {
      'cfg-brandName': c.brandName || '',
      'cfg-brandSubtitle': c.brandSubtitle || '',
      'cfg-whatsappNumber': c.whatsappNumber || '',
      'cfg-email': c.email || '',
      'cfg-location': c.location || '',
      'cfg-currency': c.currency || 'د.م',
      'cfg-shippingFee': c.shippingFee ?? 25,
      'cfg-freeShippingThreshold': c.freeShippingThreshold ?? 300,
      'cfg-promoCode': c.promoCode || '',
      'cfg-promoDiscountPct': Math.round((c.promoDiscountRate ?? 0.1) * 100),
      'cfg-facebookUrl': c.facebookUrl || '',
      'cfg-fbPixelId': c.fbPixelId || ''
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });
  }

  // Modals
  function closeAdminModals() {
    document.getElementById('admin-backdrop')?.classList.remove('open');
    document.getElementById('edit-product-modal')?.classList.remove('open');
    document.getElementById('publish-modal')?.classList.remove('open');
  }

  function openEditProductModal(productId) {
    const idx = draftData.products.findIndex(p => p.id === productId);
    if (idx === -1) return;
    const original = draftData.products[idx];
    const formState = clone(original);
    if (!Array.isArray(formState.specs)) formState.specs = [];

    const body = document.getElementById('edit-product-body');
    const titleEl = document.getElementById('edit-modal-title');
    if (titleEl) titleEl.textContent = `تعديل: ${formState.title}`;

    function drawModal() {
      body.innerHTML = `
        <form id="full-product-form">
          <div class="settings-grid">
            <div class="form-field full">
              <label for="ep-title">اسم المنتج *</label>
              <input id="ep-title" type="text" class="admin-input" value="${escapeHtml(formState.title)}" required />
            </div>

            <div class="form-field">
              <label for="ep-category">التصنيف</label>
              <select id="ep-category" class="admin-select">
                <option value="threads" ${formState.category === 'threads' ? 'selected' : ''}>خيوط زعفران</option>
                <option value="gifts" ${formState.category === 'gifts' ? 'selected' : ''}>علب هدايا</option>
                <option value="derived" ${formState.category === 'derived' ? 'selected' : ''}>منتجات مشتقة</option>
              </select>
            </div>

            <div class="form-field">
              <label for="ep-origin">المصدر / المنطقة</label>
              <input id="ep-origin" type="text" class="admin-input" value="${escapeHtml(formState.origin || '')}" />
            </div>

            <div class="form-field">
              <label for="ep-badge">نص الشارة (اختياري)</label>
              <input id="ep-badge" type="text" class="admin-input" placeholder="مثال: الأكثر مبيعاً" value="${escapeHtml(formState.badge || '')}" />
            </div>

            <div class="form-field">
              <label for="ep-badgeType">لون الشارة</label>
              <select id="ep-badgeType" class="admin-select">
                <option value="crimson" ${formState.badgeType === 'crimson' ? 'selected' : ''}>أحمر قرمزي</option>
                <option value="gold" ${formState.badgeType === 'gold' ? 'selected' : ''}>ذهبي</option>
                <option value="dark" ${formState.badgeType === 'dark' ? 'selected' : ''}>داكن</option>
              </select>
            </div>

            <div class="form-field">
              <label for="ep-rating">التقييم (من 5)</label>
              <input id="ep-rating" type="number" min="1" max="5" step="0.1" class="admin-input" value="${Number(formState.rating ?? 4.9)}" />
            </div>

            <div class="form-field">
              <label for="ep-reviews">عدد التقييمات</label>
              <input id="ep-reviews" type="number" min="0" step="1" class="admin-input" value="${Number(formState.reviews ?? 10)}" />
            </div>

            <div class="form-field full">
              <label for="ep-shortDesc">وصف مختصر (يظهر في بطاقة المتجر)</label>
              <textarea id="ep-shortDesc" rows="2" class="admin-textarea">${escapeHtml(formState.shortDesc || '')}</textarea>
            </div>

            <div class="form-field full">
              <label for="ep-fullDesc">وصف مفصل (يظهر عند الضغط على عرض التفاصيل)</label>
              <textarea id="ep-fullDesc" rows="3" class="admin-textarea">${escapeHtml(formState.fullDesc || '')}</textarea>
            </div>

            <div class="form-field full">
              <label for="ep-image">صورة المنتج (اختر صورة جاهزة، رابط، أو ارفع صورة من جهازك)</label>
              <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
                <img id="ep-img-preview" src="${escapeHtml(formState.image || 'assets/negin.jpg')}" alt="معاينة" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid var(--border);" />
                <input id="ep-image" type="text" dir="ltr" class="admin-input" style="flex:1;min-width:200px;" value="${escapeHtml(formState.image || '')}" />
                <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
                  رفع صورة
                  <input id="ep-image-file" type="file" accept="image/*" style="display:none;" />
                </label>
              </div>
              <div class="image-picker-grid">
                ${PRESET_IMAGES.map(img => `
                  <button type="button" class="img-choice ${formState.image === img.path ? 'active' : ''}" data-pick-img="${img.path}" title="${img.label}">
                    <img src="${img.path}" alt="${img.label}" />
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="form-field full">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                <label style="margin:0;">المواصفات الإضافية (تظهر في نافذة التفاصيل)</label>
                <button type="button" class="btn btn-secondary btn-sm" id="ep-add-spec">+ إضافة خاصية</button>
              </div>
              <div class="specs-rows" id="ep-specs-list">
                ${formState.specs.map(([k, val], sIdx) => `
                  <div class="spec-edit-row">
                    <input type="text" class="admin-input" placeholder="الخاصية (مثلاً: الدرجة)" value="${escapeHtml(k)}" data-spec-k="${sIdx}" />
                    <input type="text" class="admin-input" placeholder="القيمة (مثلاً: الفئة الأولى)" value="${escapeHtml(val)}" data-spec-v="${sIdx}" />
                    <button type="button" class="icon-danger-btn" data-del-spec="${sIdx}" title="حذف">×</button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" data-close-admin-modal>إلغاء</button>
            <button type="submit" class="btn btn-primary btn-sm">حفظ تفاصيل المنتج</button>
          </div>
        </form>
      `;

      // Sync temporary text fields before any re-render of specs
      function syncModalInputs() {
        formState.title = document.getElementById('ep-title')?.value.trim() || '';
        formState.category = document.getElementById('ep-category')?.value || 'threads';
        formState.categoryLabel = CATEGORY_LABELS[formState.category] || 'منتجات';
        formState.origin = document.getElementById('ep-origin')?.value.trim() || '';
        formState.badge = document.getElementById('ep-badge')?.value.trim() || '';
        formState.badgeType = document.getElementById('ep-badgeType')?.value || 'crimson';
        formState.rating = Math.min(5, Math.max(1, Number(document.getElementById('ep-rating')?.value || 5)));
        formState.reviews = Math.max(0, parseInt(document.getElementById('ep-reviews')?.value || '0', 10));
        formState.shortDesc = document.getElementById('ep-shortDesc')?.value.trim() || '';
        formState.fullDesc = document.getElementById('ep-fullDesc')?.value.trim() || '';
        formState.image = document.getElementById('ep-image')?.value.trim() || 'assets/negin.jpg';

        const specRows = body.querySelectorAll('.spec-edit-row');
        formState.specs = Array.from(specRows).map(row => [
          row.querySelector('[data-spec-k]')?.value || '',
          row.querySelector('[data-spec-v]')?.value || ''
        ]);
      }

      body.querySelectorAll('[data-pick-img]').forEach(btn => {
        btn.addEventListener('click', () => {
          syncModalInputs();
          formState.image = btn.dataset.pickImg;
          drawModal();
        });
      });

      document.getElementById('ep-image')?.addEventListener('input', e => {
        const prev = document.getElementById('ep-img-preview');
        if (prev) prev.src = e.target.value || 'assets/negin.jpg';
      });

      document.getElementById('ep-image-file')?.addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        compressImageFile(file, dataUrl => {
          syncModalInputs();
          formState.image = dataUrl;
          drawModal();
          showToast('تم تحميل الصورة وتجهيزها.');
        });
      });

      document.getElementById('ep-add-spec')?.addEventListener('click', () => {
        syncModalInputs();
        formState.specs.push(['', '']);
        drawModal();
      });

      body.querySelectorAll('[data-del-spec]').forEach(btn => {
        btn.addEventListener('click', () => {
          syncModalInputs();
          formState.specs.splice(Number(btn.dataset.delSpec), 1);
          drawModal();
        });
      });

      body.querySelectorAll('[data-close-admin-modal]').forEach(btn => {
        btn.addEventListener('click', closeAdminModals);
      });

      document.getElementById('full-product-form')?.addEventListener('submit', e => {
        e.preventDefault();
        syncModalInputs();
        if (!formState.title) {
          showToast('المرجو إدخال اسم المنتج.');
          return;
        }
        formState.specs = formState.specs.filter(([k, v]) => k.trim() || v.trim());
        draftData.products[idx] = formState;
        saveDraft();
        renderProductsList();
        closeAdminModals();
        showToast('تم حفظ تعديلات المنتج.');
      });
    }

    drawModal();
    closeAdminModals();
    document.getElementById('admin-backdrop')?.classList.add('open');
    document.getElementById('edit-product-modal')?.classList.add('open');
  }

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxSide = 720;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function openNewProduct() {
    const newId = 'prod-' + Date.now().toString(36);
    const newProd = {
      id: newId,
      visible: true,
      title: 'منتج زعفران جديد',
      category: 'threads',
      categoryLabel: 'خيوط زعفران',
      origin: 'تالوين، تارودانت',
      rating: 5.0,
      reviews: 1,
      badge: 'جديد',
      badgeType: 'crimson',
      image: 'assets/negin.jpg',
      shortDesc: 'وصف مختصر للمنتج الجديد...',
      fullDesc: 'وصف تفصيلي للمنتج وطريقة التغليف والجودة...',
      specs: [
        ['الدرجة', 'الفئة الأولى — ISO 3632'],
        ['التوصيل', '24–48 ساعة لجميع المدن']
      ],
      variants: [
        { id: 'v1', label: '1 غرام', price: 60, oldPrice: null }
      ]
    };
    draftData.products.unshift(newProd);
    saveDraft();
    renderProductsList();
    openEditProductModal(newId);
  }

  // GitHub Configuration & Publishing
  function getGhConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(GH_CFG_KEY) || '{}');
      return {
        owner: saved.owner || 'jamalaithadouu-rgb',
        repo: saved.repo || 'saffron-store',
        branch: saved.branch || 'main',
        token: saved.token || ''
      };
    } catch (e) {
      return { owner: 'jamalaithadouu-rgb', repo: 'saffron-store', branch: 'main', token: '' };
    }
  }

  function saveGhConfig(cfg) {
    localStorage.setItem(GH_CFG_KEY, JSON.stringify(cfg));
  }

  function loadGhInputs() {
    const cfg = getGhConfig();
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    setVal('gh-owner', cfg.owner);
    setVal('gh-repo', cfg.repo);
    setVal('gh-branch', cfg.branch);
    setVal('gh-token', cfg.token);
  }

  function readGhInputs() {
    return {
      owner: document.getElementById('gh-owner')?.value.trim() || 'jamalaithadouu-rgb',
      repo: document.getElementById('gh-repo')?.value.trim() || 'saffron-store',
      branch: document.getElementById('gh-branch')?.value.trim() || 'main',
      token: document.getElementById('gh-token')?.value.trim() || ''
    };
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    return btoa(binary);
  }

  async function publishToGitHub(cfg, onProgress) {
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/store-data.json`;
    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    };

    onProgress('جاري التحقق من الملف الحالي في GitHub...');
    let sha = undefined;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(cfg.branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const err = await getRes.json().catch(() => ({}));
      throw new Error(err.message || `خطأ في الاتصال (${getRes.status})`);
    }

    onProgress('جاري حفظ المنتجات والأثمنة الجديدة...');
    const contentJson = JSON.stringify(draftData, null, 2) + '\n';
    const body = {
      message: 'تحديث المنتجات والأثمنة من لوحة إدارة المتجر',
      content: utf8ToBase64(contentJson),
      branch: cfg.branch
    };
    if (sha) body.sha = sha;

    const putRes = await fetch(apiBase, {
      method: 'PUT',
      headers,
      body: JSON.stringify(body)
    });

    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      throw new Error(err.message || `فشل النشر (${putRes.status})`);
    }

    liveData = clone(draftData);
    saveDraft();
    return `https://${cfg.owner}.github.io/${cfg.repo}/`;
  }

  function downloadStoreJson() {
    const contentJson = JSON.stringify(draftData, null, 2) + '\n';
    const blob = new Blob([contentJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'store-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('تم تحميل ملف store-data.json!');
  }

  function openPublishModal() {
    const cfg = getGhConfig();
    const body = document.getElementById('publish-modal-body');

    body.innerHTML = `
      <div style="display:grid;gap:14px;">
        <div class="cod-note" style="margin:0;">
          <strong>نشر مباشر لـ GitHub Pages:</strong> أي تعديل درتيه غيولي ظاهر لجميع الزبناء فـ الموقع خلال ~30 ثانية.
        </div>

        <div class="form-field">
          <label for="pub-token">مفتاح GitHub الشخصي (Token)</label>
          <input id="pub-token" type="password" dir="ltr" class="admin-input" placeholder="github_pat_..." value="${escapeHtml(cfg.token)}" />
          <span class="form-hint">إلا ما عندكش التوكن دابا، شوف التبويب "ربط النشر التلقائي" الفوق، أو استعمل زر التحميل اليدوي لتحت.</span>
        </div>

        <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">
          <input type="checkbox" id="pub-remember" ${cfg.token ? 'checked' : ''} style="accent-color:var(--crimson);" />
          <span>احفظ المفتاح في هذا المتصفح باش المرة الجاية تنشر بضغطة وحدة</span>
        </label>

        <div id="pub-status-msg" style="font-size:13.5px;font-weight:700;color:var(--ink-secondary);min-height:20px;"></div>

        <button type="button" class="btn btn-primary btn-block" id="pub-confirm-btn">نشر الآن على المتجر</button>

        <div style="border-top:1px solid var(--border);padding-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--muted);">أو حمّل الملف ورفعو يدوياً في GitHub:</span>
          <button type="button" class="btn btn-secondary btn-sm" id="pub-download-btn">تحميل store-data.json</button>
        </div>
      </div>
    `;

    document.getElementById('pub-download-btn')?.addEventListener('click', downloadStoreJson);
    document.getElementById('pub-confirm-btn')?.addEventListener('click', async () => {
      const token = document.getElementById('pub-token')?.value.trim();
      const remember = document.getElementById('pub-remember')?.checked;
      const statusEl = document.getElementById('pub-status-msg');
      const btn = document.getElementById('pub-confirm-btn');

      if (!token) {
        statusEl.style.color = 'var(--crimson)';
        statusEl.textContent = 'المرجو إدخال مفتاح GitHub Token أولاً، أو استعمل زر التحميل اليدوي.';
        return;
      }

      const publishCfg = { ...cfg, token };
      if (remember) {
        saveGhConfig(publishCfg);
        loadGhInputs();
      }

      btn.disabled = true;
      btn.textContent = 'جاري النشر...';
      statusEl.style.color = 'var(--ink-secondary)';

      try {
        const liveUrl = await publishToGitHub(publishCfg, msg => { statusEl.textContent = msg; });
        body.innerHTML = `
          <div class="order-success">
            <div class="success-circle">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h4 style="margin:0 0 6px;font-size:21px;font-weight:800;">تم نشر التعديلات بنجاح!</h4>
            <p style="margin:0 0 18px;font-size:14px;color:var(--muted);">المتجر ديالك غادي يتحدث تلقائياً خلال 20 إلى 40 ثانية.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">زيارة المتجر المباشر</a>
              <button type="button" class="btn btn-secondary btn-sm" id="pub-done-close">إغلاق</button>
            </div>
          </div>
        `;
        document.getElementById('pub-done-close')?.addEventListener('click', closeAdminModals);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = 'نشر الآن على المتجر';
        statusEl.style.color = 'var(--crimson)';
        statusEl.textContent = `وقع مشكل: ${err.message}`;
      }
    });

    closeAdminModals();
    document.getElementById('admin-backdrop')?.classList.add('open');
    document.getElementById('publish-modal')?.classList.add('open');
  }

  // Event Binding
  function bindEvents() {
    // Tabs
    document.querySelectorAll('[data-admin-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach(t => t.classList.toggle('active', t === tab));
        document.getElementById('tab-products').style.display = target === 'products' ? 'block' : 'none';
        document.getElementById('tab-settings').style.display = target === 'settings' ? 'block' : 'none';
        document.getElementById('tab-github').style.display = target === 'github' ? 'block' : 'none';
      });
    });

    // Search & filter
    document.getElementById('admin-search')?.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderProductsList();
    });
    document.getElementById('admin-cat-filter')?.addEventListener('change', e => {
      catFilter = e.target.value;
      renderProductsList();
    });

    // Add product
    document.getElementById('add-product-btn')?.addEventListener('click', openNewProduct);

    // Product cards delegation (clicks)
    const listEl = document.getElementById('admin-products-list');
    listEl?.addEventListener('click', e => {
      const editBtn = e.target.closest('[data-edit-product]');
      if (editBtn) return openEditProductModal(editBtn.dataset.editProduct);

      const dupBtn = e.target.closest('[data-duplicate-product]');
      if (dupBtn) {
        const src = draftData.products.find(p => p.id === dupBtn.dataset.duplicateProduct);
        if (!src) return;
        const copy = clone(src);
        copy.id = 'prod-' + Date.now().toString(36);
        copy.title = `${src.title} (نسخة)`;
        draftData.products.unshift(copy);
        saveDraft();
        renderProductsList();
        showToast('تم نسخ المنتج.');
        return;
      }

      const delBtn = e.target.closest('[data-delete-product]');
      if (delBtn) {
        const pid = delBtn.dataset.deleteProduct;
        const prod = draftData.products.find(p => p.id === pid);
        if (!prod) return;
        if (confirm(`واش متأكد بغيتي تحذف "${prod.title}"؟`)) {
          draftData.products = draftData.products.filter(p => p.id !== pid);
          saveDraft();
          renderProductsList();
          showToast('تم حذف المنتج.');
        }
        return;
      }

      const addVarBtn = e.target.closest('[data-add-variant]');
      if (addVarBtn) {
        const prod = draftData.products.find(p => p.id === addVarBtn.dataset.addVariant);
        if (!prod) return;
        if (!Array.isArray(prod.variants)) prod.variants = [];
        prod.variants.push({
          id: 'v-' + Date.now().toString(36),
          label: 'وزن جديد',
          price: 100,
          oldPrice: null
        });
        saveDraft();
        renderProductsList();
        return;
      }

      const delVarBtn = e.target.closest('[data-del-variant]');
      if (delVarBtn) {
        const prod = draftData.products.find(p => p.id === delVarBtn.dataset.delVariant);
        if (!prod || !Array.isArray(prod.variants) || prod.variants.length <= 1) return;
        const vIdx = Number(delVarBtn.dataset.vidx);
        prod.variants.splice(vIdx, 1);
        saveDraft();
        renderProductsList();
      }
    });

    // Product cards delegation (inputs & toggles)
    listEl?.addEventListener('change', e => {
      const toggle = e.target.closest('[data-toggle-visible]');
      if (toggle) {
        const prod = draftData.products.find(p => p.id === toggle.dataset.toggleVisible);
        if (!prod) return;
        prod.visible = toggle.checked;
        saveDraft();
        renderProductsList();
        showToast(prod.visible ? 'المنتج ولا ظاهر في المتجر.' : 'تم إخفاء المنتج من المتجر.');
      }
    });

    listEl?.addEventListener('input', e => {
      const inp = e.target.closest('[data-var-field]');
      if (!inp) return;
      const prod = draftData.products.find(p => p.id === inp.dataset.pid);
      if (!prod) return;
      const v = prod.variants?.[Number(inp.dataset.vidx)];
      if (!v) return;

      const field = inp.dataset.varField;
      if (field === 'label') {
        v.label = inp.value;
      } else if (field === 'price') {
        v.price = Math.max(0, Number(inp.value || 0));
      } else if (field === 'oldPrice') {
        const val = Number(inp.value);
        v.oldPrice = inp.value === '' || val <= 0 ? null : val;
      }
      saveDraft();
    });

    // Settings inputs
    const cfgFields = [
      ['cfg-brandName', 'brandName', v => v],
      ['cfg-brandSubtitle', 'brandSubtitle', v => v],
      ['cfg-whatsappNumber', 'whatsappNumber', v => v.replace(/[^\d]/g, '')],
      ['cfg-email', 'email', v => v.trim()],
      ['cfg-location', 'location', v => v],
      ['cfg-currency', 'currency', v => v.trim() || 'د.م'],
      ['cfg-shippingFee', 'shippingFee', v => Math.max(0, Number(v || 0))],
      ['cfg-freeShippingThreshold', 'freeShippingThreshold', v => Math.max(0, Number(v || 0))],
      ['cfg-promoCode', 'promoCode', v => v.trim().toUpperCase()],
      ['cfg-promoDiscountPct', 'promoDiscountRate', v => Math.min(0.9, Math.max(0, Number(v || 0) / 100))],
      ['cfg-facebookUrl', 'facebookUrl', v => v.trim()],
      ['cfg-fbPixelId', 'fbPixelId', v => v.replace(/[^\d]/g, '')]
    ];

    cfgFields.forEach(([elId, key, transform]) => {
      document.getElementById(elId)?.addEventListener('input', e => {
        if (!draftData?.config) return;
        draftData.config[key] = transform(e.target.value);
        saveDraft();
      });
    });

    // Publish / Download / Reset buttons
    document.getElementById('open-publish-btn')?.addEventListener('click', openPublishModal);
    document.getElementById('download-json-btn')?.addEventListener('click', downloadStoreJson);
    document.getElementById('reset-draft-btn')?.addEventListener('click', () => {
      if (!confirm('واش بغيتي تتراجع على كاع التعديلات لي مزال ما تنشراتش؟')) return;
      draftData = clone(liveData);
      localStorage.removeItem(DRAFT_KEY);
      renderProductsList();
      renderSettingsForm();
      updatePublishStatusUI();
      showToast('تم استرجاع النسخة المنشورة.');
    });

    // GitHub settings buttons
    document.getElementById('save-gh-btn')?.addEventListener('click', () => {
      saveGhConfig(readGhInputs());
      showToast('تم حفظ إعدادات GitHub في المتصفح.');
    });

    document.getElementById('clear-gh-btn')?.addEventListener('click', () => {
      const cfg = readGhInputs();
      cfg.token = '';
      saveGhConfig(cfg);
      loadGhInputs();
      showToast('تم مسح التوكن من المتصفح.');
    });

    document.getElementById('test-gh-btn')?.addEventListener('click', async () => {
      const cfg = readGhInputs();
      if (!cfg.token) {
        showToast('أدخل مفتاح GitHub Token أولاً.');
        return;
      }
      try {
        const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`, {
          headers: {
            'Accept': 'application/vnd.github+json',
            'Authorization': `Bearer ${cfg.token}`
          }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const repo = await res.json();
        if (repo.permissions && !repo.permissions.push) {
          showToast('تم الاتصال ولكن هاد التوكن ما عندوش صلاحية الكتابة (Contents: Read and write).');
          return;
        }
        saveGhConfig(cfg);
        showToast('الاتصال ناجح مع المستودع! تقدر تنشر الآن.');
      } catch (err) {
        showToast(`فشل الاتصال: ${err.message}`);
      }
    });

    // Close modals
    document.getElementById('admin-backdrop')?.addEventListener('click', closeAdminModals);
    document.querySelectorAll('[data-close-admin-modal]').forEach(btn => btn.addEventListener('click', closeAdminModals));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAdminModals();
    });
  }

  // Initialize
  async function init() {
    loadGhInputs();
    bindEvents();

    try {
      const res = await fetch(`store-data.json?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      liveData = await res.json();
    } catch (e) {
      showToast('تعذر قراءة store-data.json. تأكد أن الموقع يشتغل عبر خادم أو GitHub Pages.');
      liveData = { config: {}, products: [] };
    }

    try {
      const savedDraft = localStorage.getItem(DRAFT_KEY);
      draftData = savedDraft ? JSON.parse(savedDraft) : clone(liveData);
    } catch (e) {
      draftData = clone(liveData);
    }

    renderProductsList();
    renderSettingsForm();
    updatePublishStatusUI();
  }

  init();
})();
