/* لينا — تطبيق قايمة تجهيز الجواز
   كود جديد بالكامل (vanilla JS، من غير build). بيشتغل أوفلاين وبيزامن لما يبقى فيه حساب. */
(function () {
    'use strict';

    window.__LINA_VER__ = 'v124';
    var SUPABASE_URL = 'https://avscreodkuvxhujsynmr.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_sQX40u4OcPvBwTkOqsFeuQ_E5Y14SeZ';
    var ADMIN_EMAIL = 'bassemmoustafa44@gmail.com';
    var KEY = 'lina.app.v2';
    var TOKEN_KEY = 'sb-avscreodkuvxhujsynmr-auth-token';

    /* ---------------- i18n ---------------- */

    var STR = {
        ar: {
            app: 'Lina',
            tagline: 'قايمة تجهيز الجواز لك ولشريكك في مكان واحد',
            home: 'الرئيسية', doc: 'المنقولات', journey: 'رحلتنا', market: 'التجار', settings: 'الإعدادات',
            budget: 'الميزانية', paid: 'اتدفع', left: 'فاضل من الميزانية',
            addItem: 'ضيف بند', items: 'بند', noItems: 'مفيش بنود لسه. ابدأ ببند واحد وخلّص.',
            all: 'الكل', name: 'الاسم', phone: 'رقم الموبايل', accountType: 'نوع الحساب',
            groom: 'عريس', bride: 'عروسة', merchant: 'تاجر',
            partnerName: 'اسم الشريك (اختياري)', weddingDate: 'تاريخ الجواز (اختياري)',
            start: 'يلا نبدأ', save: 'حفظ', cancel: 'إلغاء', close: 'تمام', edit: 'تعديل', remove: 'شيل',
            itemName: 'اسم البند', category: 'القسم', qty: 'العدد', price: 'السعر', who: 'مين هيدفع',
            paidFlag: 'اتدفع', priority: 'أساسي', note: 'ملاحظات',
            invoice: 'الفاتورة', invoiceAdd: 'ارفع فاتورة', invoiceChange: 'تغيير الفاتورة', invoiceNone: 'مفيش فاتورة',
            warranty: 'الضمان', warrantyYears: 'سنين الضمان', warrantyPlace: 'مكان الضمان',
            history: 'سجل تغيير السعر', noHistory: 'مفيش تغييرات في السعر',
            priceChanged: 'السعر اتغيّر من {from} لـ {to}',
            profile: 'بياناتي', theme: 'الثيم', language: 'اللغة',
            themeDark: 'ليلي', themeBride: 'وردي', themeGroom: 'أسود وأصفر', themeLight: 'نهاري',
            partner: 'الشريك', addPartner: 'ضيف شريك', inviteCode: 'كود الدعوة',
            shareWhatsapp: 'ابعت الكود على واتساب', copyCode: 'انسخ الكود',
            partnerPending: 'الكود ده لسه محدش استخدمه، ومفيش ربط لحد ما شريكك يكتبه ويوافق.',
            itemNameRequired: 'اكتب اسم البند.',
            unlink: 'فك الربط',
            unlinkAsk: 'تفك الربط؟ القايمة هتتقسم تاني: كل واحد هيفضل شايف اللي هو ضافه، والتعديلات الجديدة مش هتتنقل.',
            accountTypeTitle: 'نوع الحساب',
            switchRole: 'غيّر نوع الحساب',
            settingsTitle: 'الإعدادات', account: 'الحساب', signIn: 'دخول', signOut: 'خروج',
            email: 'الإيميل', password: 'الباسورد', signUp: 'حساب جديد',
            admin: 'لوحة التحكم', adminOnly: 'الصفحة دي لصاحب التطبيق بس.',
            merchantsTitle: 'تجار ومحلات', merchantEmpty: 'مفيش منتجات لسه.',
            addProduct: 'ضيف منتج', productName: 'اسم المنتج', delivery: 'التوصيل', discount: 'الخصم',
            images: 'صور', saveProduct: 'حفظ المنتج',
            docTitle: 'قائمة المنقولات', docFullName: 'الاسم بالكامل', docId: 'رقم البطاقة',
            docGroomId: 'بطاقة العريس', docBrideId: 'بطاقة العروسة',
            docUpload: 'ارفع صورة البطاقة', docCamera: 'صوّر البطاقة',
            downloadPdf: 'تحميل PDF', print: 'طباعة',
            preparing: 'بنجهّز الملف…', pdfDone: 'الملف اتنزّل ({n} صفحة)',
            total: 'الإجمالي', totalWords: 'الإجمالي كتابةً', date: 'التاريخ',
            exported: 'اتنزّل', install: 'ثبّت Lina', installed: 'التطبيق مثبّت',
            required: 'اكتب اسمك الأول.', phoneBad: 'رقم الموبايل لازم أرقام من 8 لـ 15.',
            saved: 'اتحفظ', deleted: 'اتحذف', itemSaved: 'البند اتحفظ',
            journeyTitle: 'رحلتنا مبتنتهيش بالجواز',
            journeySub: 'بعد الجواز: شهر العسل، خروجات، متابعة حمل، ولادة، مستلزمات البيبي، وحضانات.',
            officialLink: 'اللينك الرسمي', call: 'اتصال', phoneUnknown: 'الرقم مش متأكد منه',
            backup: 'نسخة احتياطية', exportData: 'نزّل نسخة من بياناتي', importData: 'رجّع نسخة',
            yes: 'أيوه', no: 'لأ'
        },
        en: {
            app: 'Lina',
            tagline: 'Your wedding preparation list, in one place',
            home: 'Home', doc: 'Deed', journey: 'Our journey', market: 'Vendors', settings: 'Settings',
            budget: 'Budget', paid: 'Paid', left: 'Left in budget',
            addItem: 'Add item', items: 'items', noItems: 'No items yet. Start with one.',
            all: 'All', name: 'Name', phone: 'Mobile number', accountType: 'Account type',
            groom: 'Groom', bride: 'Bride', merchant: 'Merchant',
            partnerName: 'Partner name (optional)', weddingDate: 'Wedding date (optional)',
            start: 'Let\'s start', save: 'Save', cancel: 'Cancel', close: 'Done', edit: 'Edit', remove: 'Delete',
            itemName: 'Item name', category: 'Category', qty: 'Qty', price: 'Price', who: 'Owner',
            paidFlag: 'Paid', priority: 'Essential', note: 'Notes',
            invoice: 'Invoice', invoiceAdd: 'Attach invoice', invoiceChange: 'Change invoice', invoiceNone: 'No invoice',
            warranty: 'Warranty', warrantyYears: 'Warranty years', warrantyPlace: 'Warranty place',
            history: 'Price history', noHistory: 'No price changes',
            priceChanged: 'Price changed from {from} to {to}',
            profile: 'My details', theme: 'Theme', language: 'Language',
            themeDark: 'Night', themeBride: 'Pink', themeGroom: 'Black & yellow', themeLight: 'Day',
            partner: 'Partner', addPartner: 'Add partner', inviteCode: 'Invite code',
            shareWhatsapp: 'Send the code on WhatsApp', copyCode: 'Copy code',
            partnerPending: 'Nobody used this code yet. Nothing is linked until your partner enters it and agrees.',
            itemNameRequired: 'Write the item name.',
            unlink: 'Unlink',
            unlinkAsk: 'Unlink the two accounts? The list splits again: each of you keeps what they added, and new changes stop moving across.',
            accountTypeTitle: 'Account type',
            switchRole: 'Change account type',
            settingsTitle: 'Settings', account: 'Account', signIn: 'Sign in', signOut: 'Sign out',
            email: 'Email', password: 'Password', signUp: 'Create account',
            admin: 'Admin panel', adminOnly: 'This page is for the app owner only.',
            merchantsTitle: 'Vendors & shops', merchantEmpty: 'No products yet.',
            addProduct: 'Add product', productName: 'Product name', delivery: 'Delivery', discount: 'Discount',
            images: 'Photos', saveProduct: 'Save product',
            docTitle: 'Marriage property deed', docFullName: 'Full name', docId: 'ID number',
            docGroomId: 'Groom ID', docBrideId: 'Bride ID',
            docUpload: 'Upload ID photo', docCamera: 'Take ID photo',
            downloadPdf: 'Download PDF', print: 'Print',
            preparing: 'Preparing the file…', pdfDone: 'Downloaded ({n} pages)',
            total: 'Total', totalWords: 'Total in words', date: 'Date',
            exported: 'Downloaded', install: 'Install Lina', installed: 'App installed',
            required: 'Write your first name.', phoneBad: 'Phone must be 8 to 15 digits.',
            saved: 'Saved', deleted: 'Deleted', itemSaved: 'Item saved',
            journeyTitle: 'Our journey does not end at the wedding',
            journeySub: 'After the wedding: honeymoon, outings, pregnancy checkups, delivery, baby supplies, nurseries.',
            officialLink: 'Official link', call: 'Call', phoneUnknown: 'Number not confirmed',
            backup: 'Backup', exportData: 'Download my data', importData: 'Restore a backup',
            yes: 'Yes', no: 'No'
        }
    };

    var CATS = [
        { id: 'appliances', ar: 'أجهزة كهربائية', en: 'Appliances' },
        { id: 'kitchen', ar: 'مطبخ وسفرة', en: 'Kitchen & dining' },
        { id: 'bedroom', ar: 'غرفة نوم', en: 'Bedroom' },
        { id: 'salon', ar: 'صالون واستقبال', en: 'Living room' },
        { id: 'textiles', ar: 'سجاد وستائر', en: 'Rugs & curtains' },
        { id: 'gold', ar: 'شبكة ودهب', en: 'Gold' },
        { id: 'clothes', ar: 'ملابس وأحذية', en: 'Clothes' },
        { id: 'other', ar: 'مستلزمات تانية', en: 'Other' }
    ];

    /* ---------------- القايمة المعيارية (٧٠ بند) ---------------- */

    function stdList() { return window.LINA_CHECKLIST || []; }
    function stdItem(key) {
        var l = stdList();
        for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i];
        return null;
    }
    function itemName(it) {
        if (it.std) {
            var c = stdItem(it.std);
            if (c) return lang() === 'en' ? c.en : c.ar;
        }
        return it.name;
    }
    function stdProgress() {
        var l = stdList(), have = {}, done = 0, added = 0;
        S.items.forEach(function (it) { if (it.std) { have[it.std] = true; if (it.done) done++; } });
        l.forEach(function (c) { if (have[c.key]) added++; });
        return { total: l.length, added: added, done: done };
    }
    function importStandardList() {
        var l = stdList(), have = {}, added = 0;
        S.items.forEach(function (it) { if (it.std) have[it.std] = true; });
        l.forEach(function (c) {
            if (have[c.key]) return;
            S.items.push({
                id: uid(), std: c.key, name: c.ar, cat: c.cat, qty: 1, price: 0, who: '',
                paid: false, done: false, priority: false, note: '', invoice: null,
                warranty: { years: '', place: '' }, history: []
            });
            added++;
        });
        save();
        render();
        toast(added
            ? (lang() === 'en' ? 'Added ' + added + ' items to your list' : 'اتضاف ' + added + ' بند للقايمة')
            : (lang() === 'en' ? 'Every standard item is already in your list' : 'كل بنود القايمة المعيارية موجودة عندك خلاص'));
    }

    /* ---------------- state ---------------- */

    function defaults() {
        return {
            v: 2,
            profile: null,
            budget: 0,
            items: [],
            products: [],
            merchant: null,
            settings: { lang: 'ar' }
        };
    }

    var S = load();
    setTimeout(function () { refreshSession(); }, 800);
    setTimeout(function () { hydrateAccountProfile(); }, 1400);
    setTimeout(function () { if (typeof pushInvoices === 'function') pushInvoices(); }, 2600);
    setTimeout(function () { migrateInvoices(); }, 0);

    function bucketKey() {
        var s = getSession();
        return KEY + (s && s.userId ? ':' + s.userId : ':guest');
    }

    function load() {
        try {
            var raw = localStorage.getItem(bucketKey());
            if (!raw) {
                // مفيش نقل أوتوماتيك لبيانات الجهاز: بنسأل صاحبها الأول
                var session0 = getSession();
                var guestRaw = localStorage.getItem(KEY + ':guest') || localStorage.getItem(KEY);
                if (session0 && session0.userId && guestRaw) {
                    try {
                        var g = JSON.parse(guestRaw);
                        if (g && g.profile && !g.claimedBy) window.__linaGuestClaim = g;
                    } catch (e2) { /* ignore */ }
                }
            }
            if (!raw) {
                // migrate from the old platform profile if present
                var legacy = JSON.parse(localStorage.getItem('lina.profile.v1') || 'null');
                var fresh = defaults();
                if (legacy && legacy.name) {
                    fresh.profile = {
                        name: legacy.name,
                        phone: legacy.phone || '',
                        accountType: legacy.accountType || 'groom',
                        partnerName: legacy.partnerName || '',
                        weddingDate: legacy.weddingDate || '',
                        idNumber: ''
                    };
                }
                return fresh;
            }
            var parsed = JSON.parse(raw);
            var base = defaults();
            base.profile = parsed.profile || null;
            base.budget = parsed.budget || 0;
            base.items = parsed.items || [];
            base.products = parsed.products || [];
            base.merchant = parsed.merchant || null;
            base.settings = parsed.settings || base.settings;
            /* الحاجات اللي بتتكتب وقت التشغيل: من غير السطور دي كانت بتضيع مع أول تحديث للصفحة */
            base.deposit = parsed.deposit || null;
            base.deedSerial = parsed.deedSerial || '';
            base.deedReviewedSig = parsed.deedReviewedSig || '';
            base.journey = parsed.journey || {};
            base.budgetLines = parsed.budgetLines || [];
            return base;
        } catch (e) {
            return defaults();
        }
    }

    function save() {
        try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { toast('مش قادر أحفظ'); }
        if (typeof scheduleShareSync === 'function') scheduleShareSync();
    }

    /* ---------------- invoice files: IndexedDB, not localStorage ---------------- */
    var INV_DB = 'lina-files', INV_STORE = 'invoices';
    function invDb() {
        return new Promise(function (res, rej) {
            if (!window.indexedDB) { rej(new Error('no-idb')); return; }
            var rq = indexedDB.open(INV_DB, 2);
            rq.onupgradeneeded = function () {
                if (!rq.result.objectStoreNames.contains(INV_STORE)) rq.result.createObjectStore(INV_STORE);
            };
            rq.onblocked = function () { rej(new Error('idb-blocked')); };
            rq.onsuccess = function () { res(rq.result); };
            rq.onerror = function () { rej(rq.error); };
        });
    }
    function invPut(id, obj) {
        return invDb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction(INV_STORE, 'readwrite');
                tx.objectStore(INV_STORE).put(obj, id);
                tx.oncomplete = function () { db.close(); res(true); };
                tx.onerror = function () { db.close(); rej(tx.error); };
            });
        });
    }
    function invGet(id) {
        return invDb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction(INV_STORE, 'readonly');
                var rq = tx.objectStore(INV_STORE).get(id);
                rq.onsuccess = function () { db.close(); res(rq.result || null); };
                rq.onerror = function () { db.close(); rej(rq.error); };
            });
        });
    }
    function invDel(id) {
        if (!id) return Promise.resolve(false);
        return invDb().then(function (db) {
            return new Promise(function (res) {
                var tx = db.transaction(INV_STORE, 'readwrite');
                tx.objectStore(INV_STORE).delete(id);
                tx.oncomplete = function () { db.close(); res(true); };
                tx.onerror = function () { db.close(); res(false); };
            });
        });
    }
    function newInvId() { return 'inv' + Date.now() + Math.floor(Math.random() * 1000); }

    /* صور الفواتير بتروح كمان على Supabase Storage عشان تفضل مع صاحبها لو غيّر الموبايل.
       النسخة المحلية بتفضل موجودة لحد ما الرفع يتأكد، فمفيش فاتورة بتضيع. */
    function invBucketPath(id) {
        var sess = getSession();
        if (!sess || !sess.userId) return '';
        return sess.userId + '/' + id;
    }

    function invUpload(id, rec) {
        var sess = getSession();
        if (!sess || !sess.token || !rec || !rec.data) return Promise.resolve(false);
        var path = invBucketPath(id);
        if (!path) return Promise.resolve(false);
        return fetch(rec.data).then(function (r) { return r.blob(); }).then(function (blob) {
            return fetch(SUPABASE_URL + '/storage/v1/object/lina-invoices/' + path, {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer ' + sess.token,
                    'apikey': SUPABASE_KEY,
                    'Content-Type': rec.type || blob.type || 'application/octet-stream',
                    'x-upsert': 'true'
                },
                body: blob
            });
        }).then(function (r) {
            if (!r.ok) return false;
            (S.items || []).forEach(function (item) {
                if (item.invoice && item.invoice.id === id) item.invoice.remote = path;
            });
            save();
            return true;
        }).catch(function () { return false; });
    }

    function invSignedUrl(path) {
        var sess = getSession();
        if (!sess || !sess.token) return Promise.resolve('');
        return fetch(SUPABASE_URL + '/storage/v1/object/sign/lina-invoices/' + path, {
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' + sess.token, 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ expiresIn: 3600 })
        }).then(function (r) { return r.json(); }).then(function (j) {
            if (!j || !j.signedURL) return '';
            return SUPABASE_URL + '/storage/v1' + j.signedURL;
        }).catch(function () { return ''; });
    }

    /* أي فاتورة محفوظة محليًا ولسه مش مرفوعة، بنرفعها في الخلفية */
    function pushInvoices() {
        var jobs = [];
        (S.items || []).forEach(function (item) {
            var inv = item && item.invoice;
            if (!inv || !inv.id || inv.remote) return;
            jobs.push(invGet(inv.id).then(function (rec) {
                if (!rec || !rec.data) return false;
                return invUpload(inv.id, rec);
            }).catch(function () { return false; }));
        });
        return Promise.all(jobs);
    }

    function invRemoveRemote(inv) {
        var sess = getSession();
        if (!inv || !inv.remote || !sess || !sess.token) return Promise.resolve(false);
        return fetch(SUPABASE_URL + '/storage/v1/object/lina-invoices/' + inv.remote, {
            method: 'DELETE',
            headers: { 'Authorization': 'Bearer ' + sess.token, 'apikey': SUPABASE_KEY }
        }).catch(function () { return null; });
    }
    /* move any invoice base64 still sitting in localStorage into IndexedDB (once) */
    function migrateInvoices() {
        var moved = 0, jobs = [];
        (S.items || []).forEach(function (item) {
            var inv = item && item.invoice;
            if (!inv || !inv.data) return;
            var id = inv.id || newInvId();
            jobs.push(invPut(id, { name: inv.name, type: inv.type, data: inv.data }).then(function () {
                item.invoice = { name: inv.name, type: inv.type, id: id };
                moved++;
            }).catch(function () {}));
        });
        if (!jobs.length) return Promise.resolve(0);
        return Promise.all(jobs).then(function () { if (moved) save(); return moved; });
    }
    function paintInvoice(box, inv) {
        if (!box) return;
        box.innerHTML = '';
        if (!inv) return;
        if (String(inv.type || '').indexOf('image') === 0) {
            var thumb = h('img', 'thumb');
            box.appendChild(thumb);
            if (inv.data) thumb.src = inv.data;
            else if (inv.id) invGet(inv.id).then(function (rec) {
                if (rec && rec.data) { thumb.src = rec.data; return; }
                /* مفيش نسخة على الجهاز؟ نجيبها من السيرفر */
                if (inv.remote) invSignedUrl(inv.remote).then(function (u) { if (u) thumb.src = u; });
            }).catch(function () {
                if (inv.remote) invSignedUrl(inv.remote).then(function (u) { if (u) thumb.src = u; });
            });
        }
        box.appendChild(h('span', 'tiny', inv.name || ''));
    }

    function reloadState() {
        S = load();
        applyTheme();
        render();
        hydrateAccountProfile();
        try { syncStart(); } catch (e) { /* ignore */ }
    }

    function lang() { return S.settings.lang === 'en' ? 'en' : 'ar'; }
    function t(key) {
        var pack = STR[lang()] || STR.ar;
        return pack[key] != null ? pack[key] : (STR.ar[key] || key);
    }
    function catName(id) {
        for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i][lang()];
        return id;
    }
    function isRTL() { return lang() === 'ar'; }

    /* ---------------- helpers ---------------- */

    function uid() {
        return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    function descFor(item) {
        if (!item) return null;
        if (lang() === 'en') {
            if (item.description_en) return { text: item.description_en, ar: false };
            var ar = item.description_ar || item.description;
            return ar ? { text: ar, ar: true } : null;
        }
        var a = item.description_ar || item.description;
        return a ? { text: a, ar: false } : null;
    }
    function renderDesc(card, item) {
        var d = descFor(item);
        if (!d) return;
        var p = h('p', d.ar ? 'muted desc-ar' : 'muted', d.text);
        if (d.ar) { p.setAttribute('dir', 'rtl'); p.setAttribute('lang', 'ar'); }
        card.appendChild(p);
    }

    function itemsCount(n) {
        n = Number(n) || 0;
        if (lang() === 'en') return n + (n === 1 ? ' item' : ' items');
        if (n === 1) return 'بند واحد';
        if (n === 2) return 'بندين';
        if (n >= 3 && n <= 10) return n + ' بنود';
        return n + ' بند';
    }
    function money(n) {
        var v = Number(n) || 0;
        return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    function cur() { return lang() === 'en' ? 'EGP' : 'ج.م'; }
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function $(sel, root) { return (root || document).querySelector(sel); }
    function h(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }
    function svg(path) {
        var ns = 'http://www.w3.org/2000/svg';
        var s = document.createElementNS(ns, 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('aria-hidden', 'true');
        var p = document.createElementNS(ns, 'path');
        p.setAttribute('d', path);
        s.appendChild(p);
        return s;
    }
    var ICON = {
        home: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z',
        doc: 'M6 2h8l4 4v16H6zM14 2v4h4',
        journey: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
        market: 'M4 7h16l-1.5 12h-13zM9 7V5a3 3 0 016 0v2',
        menu: 'M3 5h18v2H3zM3 11h18v2H3zM3 17h18v2H3z',
        settings: 'M12 8a4 4 0 100 8 4 4 0 000-8zm9 4l-2 .5-.6 1.4 1.2 1.7-1.6 1.6-1.7-1.2-1.4.6L15 19h-2l-.5-2-1.4-.6-1.7 1.2L7.8 16l1.2-1.7-.6-1.4L6 12v-2l2-.5.6-1.4L7.4 6.4 9 4.8l1.7 1.2 1.4-.6L13 3h2l.5 2 1.4.6 1.7-1.2 1.6 1.6-1.2 1.7.6 1.4L21 10z',
        plus: 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z',
        back: 'M10 6l-6 6 6 6V6zm10 0l-6 6 6 6V6z'
    };

    function toast(text) {
        var el = h('div', 'toast', text);
        document.body.appendChild(el);
        setTimeout(function () { el.remove(); }, 3000);
    }

    function openSheet(title, build) {
        var back = h('div', 'sheet-back');
        var sheet = h('div', 'sheet');
        var head = h('div', 'sheet-head');
        head.appendChild(h('h2', '', title));
        var close = h('button', 'icon-btn', t('close'));
        close.type = 'button';
        close.addEventListener('click', function () { back.remove(); });
        head.appendChild(close);
        sheet.appendChild(head);
        build(sheet, function () { back.remove(); });
        fixDateInputs(sheet);
        back.appendChild(sheet);
        back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });
        document.getElementById('overlay-root').appendChild(back);
        return back;
    }

    /* تواريخ dd/mm/yyyy في التطبيق العربي (المتصفح بياخد الشكل من lang بتاع الحقل) */
    function fixDateInputs(scope) {
        try {
            var root = scope || document;
            Array.prototype.slice.call(root.querySelectorAll('input[type=date]')).forEach(function (i) {
                if (!i.getAttribute('lang')) i.setAttribute('lang', 'en-GB');
            });
        } catch (e) { /* ignore */ }
    }

    function applyTheme() {
        var th = (S.settings && S.settings.theme) || '';
        /* شاشة الدخول: لو مفيش ثيم في الحساب، نستخدم آخر ثيم محفوظ على الجهاز */
        if (!th) {
            try { th = localStorage.getItem('lina.lastTheme') || ''; } catch (e) { th = ''; }
        } else {
            try { localStorage.setItem('lina.lastTheme', th); } catch (e) { /* ignore */ }
        }
        if (roleOf() === 'merchant' && th !== 'light' && th !== 'merchant') th = 'merchant';
        /* لو لسه مختارش عريس ولا عروسة: شكل محايد للعرض بس، من غير ما يتحفظ أي دور أو ثيم */
        document.documentElement.setAttribute('data-theme', th || 'neutral');
        document.documentElement.setAttribute('lang', lang());
        document.documentElement.setAttribute('dir', isRTL() ? 'rtl' : 'ltr');
    }

    /* ---------------- totals ---------------- */

    function totals() {
        var budget = Number(S.budget) || 0;
        var total = 0, paid = 0;
        for (var i = 0; i < S.items.length; i++) {
            var it = S.items[i];
            var line = (Number(it.price) || 0) * (Number(it.qty) || 1);
            total += line;
            if (it.paid) paid += line;
        }
        return {
            budget: budget,
            total: total,
            paid: paid,
            left: budget - paid,
            over: paid > budget ? paid - budget : 0,
            spentLeft: total - paid
        };
    }

    /* ---------------- router ---------------- */

    var routes = {};

    function go(hash) {
        if (location.hash === hash) render();
        else location.hash = hash;
    }

    function render() {
        applyTheme();
        var path = (location.hash || '#/').replace(/^#/, '');
        /* شيت مفتوح من شاشة تانية مايفضلش عارض الشاشة الجديدة */
        if (window.__linaPath !== path) {
            window.__linaPath = path;
            var ovRoot = document.getElementById('overlay-root');
            if (ovRoot) ovRoot.innerHTML = '';
            document.body.classList.remove('has-docbar');
        }
        if (!S.profile && path !== '/start') path = '/start';
        if (S.profile && path === '/start') path = '/';
        var parts = path.split('/').filter(Boolean);
        var root = parts[0] || '';
        var view = routes[root] || routes[''];
        var app = document.getElementById('app');
        var gateSess = getSession();
        if (!gateSess) { renderAuthGate(app); return; }
        setTimeout(function () { fixDateInputs(document); }, 0);
        if (gateSess && gateSess.userId) markCodeOk(gateSess.userId);
        app.innerHTML = '';
        if (path !== '/start') {
            /* الشريط العلوي: أدوات التحكم ناحية الشريط الجانبي، واللوجو وكلامه في الناحية التانية.
               العربي: الأدوات يمين واللوجو شمال. الإنجليزي: العكس. */
            var bar = h('div', 'topbar');
            var ctl = h('div', 'topbar-ctl');
            ctl.id = 'topbarCtl';
            var menuBtn = h('button', 'icon-btn menu-btn');
            menuBtn.type = 'button';
            menuBtn.setAttribute('aria-label', lang() === 'en' ? 'Menu' : 'القائمة');
            menuBtn.appendChild(svg(ICON.menu));
            menuBtn.addEventListener('click', function () { openSidebar(); });
            ctl.appendChild(menuBtn);
            var isMerchant = S.profile && S.profile.accountType === 'merchant';
            var roleTag = h('span', 'topbar-role', isMerchant
                ? (lang() === 'en' ? 'Merchant' : 'تاجر')
                : (roleOf() === 'bride'
                    ? (lang() === 'en' ? 'Bride' : 'عروسة')
                    : (lang() === 'en' ? 'Groom' : 'عريس')));
            ctl.appendChild(roleTag);
            bar.appendChild(ctl);
            bar.appendChild(h('div', 'spacer'));
            var brand = h('div', 'topbar-brand');
            var logo = h('img', 'topbar-logo');
            logo.src = './icons/icon-192.png';
            logo.alt = 'Lina';
            brand.appendChild(logo);
            var wordmark = h('div');
            wordmark.appendChild(h('div', 'topbar-name', 'Lina'));
            wordmark.appendChild(h('div', 'topbar-tag', lang() === 'en' ? 'Wedding prep list' : 'قايمة تجهيز الجواز'));
            brand.appendChild(wordmark);
            bar.appendChild(brand);
            app.appendChild(bar);
        }
        var nav = buildSidebar(path, root);
        document.body.classList.remove('has-docbar');
        view(app, parts.slice(1));
        var foot = h('div', 'app-foot');
        foot.appendChild(h('span', '', lang() === 'en' ? 'Design and development: BSVI Technology' : 'تصميم وتطوير: BSVI Technology'));
        app.appendChild(foot);
        if (path !== '/start') app.appendChild(nav);
        syncInstallFab(app);
    }

    window.addEventListener('hashchange', render);

    /* ---------------- start (onboarding) ---------------- */

    var GOVS = [
        ['القاهرة', 30.04, 31.24], ['الجيزة', 30.01, 31.21], ['الإسكندرية', 31.20, 29.92],
        ['القليوبية', 30.46, 31.18], ['الشرقية', 30.59, 31.50], ['الدقهلية', 31.04, 31.38],
        ['كفر الشيخ', 31.11, 30.94], ['الغربية', 30.79, 31.00], ['المنوفية', 30.55, 31.01],
        ['البحيرة', 31.03, 30.47], ['دمياط', 31.42, 31.81], ['بورسعيد', 31.26, 32.30],
        ['الإسماعيلية', 30.60, 32.27], ['السويس', 29.97, 32.53], ['شمال سيناء', 31.13, 33.80],
        ['جنوب سيناء', 28.24, 33.62], ['الفيوم', 29.31, 30.84], ['بني سويف', 29.07, 31.10],
        ['المنيا', 28.09, 30.75], ['أسيوط', 27.18, 31.18], ['سوهاج', 26.56, 31.69],
        ['قنا', 26.16, 32.72], ['الأقصر', 25.69, 32.64], ['أسوان', 24.09, 32.90],
        ['البحر الأحمر', 27.26, 33.81], ['الوادي الجديد', 25.44, 30.55], ['مطروح', 31.35, 27.24]
    ];

    function govCoord(name) {
        var target = String(name || '').trim();
        for (var i = 0; i < GOVS.length; i++) if (GOVS[i][0] === target) return GOVS[i];
        return null;
    }

    function nearestGovs(name, count) {
        var base = govCoord(name);
        if (!base) return [];
        var out = [];
        for (var i = 0; i < GOVS.length; i++) {
            if (GOVS[i][0] === base[0]) continue;
            var dLat = (GOVS[i][1] - base[1]) * 111;
            var dLon = (GOVS[i][2] - base[2]) * 111 * Math.cos(base[1] * Math.PI / 180);
            out.push({ name: GOVS[i][0], km: Math.round(Math.sqrt(dLat * dLat + dLon * dLon)) });
        }
        out.sort(function (a, b) { return a.km - b.km; });
        return out.slice(0, count || 3);
    }

    function govSelect(current) {
        var sel = h('select', 'select');
        var ph = h('option', '', lang() === 'en' ? 'Choose your governorate' : 'اختار محافظتك');
        ph.value = '';
        sel.appendChild(ph);
        GOVS.forEach(function (g) {
            var o = h('option', '', g[0]);
            o.value = g[0];
            if (current === g[0]) o.selected = true;
            sel.appendChild(o);
        });
        return sel;
    }

    function cityOf(obj) {
        var c = String((obj && (obj.city || obj.area)) || '');
        if (/كل المحافظات|أي محافظة|اى محافظة|جميع المحافظات|^مصر$/.test(c.trim())) return '';
        for (var i = 0; i < GOVS.length; i++) if (c.indexOf(GOVS[i][0]) > -1) return GOVS[i][0];
        return c ? c.trim() : '';
    }

    function splitByCity(list, myCity, nearNames) {
        var same = [], near = [];
        list.forEach(function (item) {
            var c = cityOf(item);
            if (!c) { same.push(item); return; }
            if (myCity && c === myCity) { same.push(item); return; }
            if (nearNames.indexOf(c) > -1) { near.push(item); return; }
        });
        return { same: same, near: near };
    }

    /* اسم القايمة بيختلف حسب الطرف: العروسة «جهازي» والعريس «تجهيزي» */
    function listLabel() {
        var en = lang() === 'en';
        if (roleOf() === 'bride') return en ? 'My trousseau' : 'جهازي';
        if (roleOf() === 'merchant') return en ? 'My list' : 'قايمتي';
        return en ? 'My preparation' : 'تجهيزي';
    }

    /* ترتيب الشريط الجانبي زي ما صاحب المشروع طلبه بالحرف */
    function sidebarItems() {
        var en = lang() === 'en';
        var merchant = S.profile && S.profile.accountType === 'merchant';
        if (merchant) {
            return {
                nav: [
                    ['#/market/shop', en ? 'My shop' : 'متجري'],
                    ['#/market/all', en ? 'The market' : 'السوق']
                ],
                after: false,
                rest: [
                    ['#/feedback', en ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'],
                    ['#/settings', t('settings')]
                ]
            };
        }
        return {
            nav: [
                ['#/', t('home')],
                ['#/list', listLabel()],
                ['#/budget', en ? 'The budget' : 'الميزانية'],
                ['#/journey', en ? 'Honeymoon' : 'شهر العسل'],
                ['#/market', en ? 'Vendors we buy from' : 'تجار نشتري منهم'],
                ['#/log', en ? 'Warranty and invoice photos' : 'الضمان وصور الفواتير'],
                ['#/doc', en ? 'The deed' : 'قائمة المنقولات']
            ],
            after: true,
            rest: [
                ['#/partner', en ? 'Add a partner' : 'اضافه شريك'],
                ['#/market/shop', en ? 'I am a merchant' : 'أنا تاجر'],
                ['#/feedback', en ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'],
                ['#/settings', t('settings')]
            ]
        };
    }

    function buildSidebar(path, root) {
        var wrap = h('div', 'sidebar');
        var scrim = h('div', 'sidebar-scrim');
        var panel = h('aside', 'sidebar-panel');
        var head = h('div', 'sidebar-head');
        head.appendChild(h('b', '', lang() === 'en' ? 'Menu' : 'القائمة'));
        var closeBtn = h('button', 'icon-btn', '×');
        closeBtn.type = 'button';
        closeBtn.addEventListener('click', function () { wrap.classList.remove('is-open'); });
        head.appendChild(closeBtn);
        panel.appendChild(head);

        var items = sidebarItems();
        function link(pair) {
            var a = h('a', 'sidebar-link');
            a.href = pair[0];
            a.textContent = pair[1];
            if (('#' + path) === pair[0]) a.className = 'sidebar-link is-on';
            a.addEventListener('click', function () { wrap.classList.remove('is-open'); });
            panel.appendChild(a);
        }
        items.nav.forEach(link);

        if (items.after) {
            var afterBtn = h('button', 'btn btn-soft btn-wide sidebar-after', lang() === 'en' ? 'After our wedding ❤️' : 'بعد جوازنا ❤️');
            afterBtn.type = 'button';
            afterBtn.addEventListener('click', function () {
                wrap.classList.remove('is-open');
                setPhase('after');
                go('#/journey');
            });
            panel.appendChild(afterBtn);
            panel.appendChild(h('div', 'sidebar-note', lang() === 'en' ? 'Things we will need after the wedding' : 'حاجات هنحتاجها بعد الجواز'));
        }

        items.rest.forEach(link);

        var addItemBtn = h('button', 'btn btn-wide', t('addItem'));
        addItemBtn.type = 'button';
        addItemBtn.addEventListener('click', function () { wrap.classList.remove('is-open'); openItem(null); });
        panel.appendChild(addItemBtn);
        if (getSession()) {
            var outBtn = h('button', 'btn btn-ghost btn-wide sidebar-logout', lang() === 'en' ? 'Sign out' : 'خروج من الحساب');
            outBtn.type = 'button';
            outBtn.addEventListener('click', function () {
                wrap.classList.remove('is-open');
                signOut();
                render();
            });
            panel.appendChild(outBtn);
        }

        wrap.appendChild(scrim);
        wrap.appendChild(panel);
        scrim.addEventListener('click', function () { wrap.classList.remove('is-open'); });
        return wrap;
    }

    function openSidebar() {
        var sb = document.querySelector('.sidebar');
        if (sb) sb.classList.add('is-open');
    }

    routes['start'] = function (root) {
        var en = lang() === 'en';
        var card = h('div', 'card stack');
        card.style.marginTop = '18px';
        card.appendChild(h('h1', '', en ? 'Who are you?' : 'إنت مين؟'));
        card.appendChild(h('p', 'muted', en
            ? 'Pick your side so the app opens in your colours, then write your name and your phone number.'
            : 'اختار جانبك عشان التطبيق يفتح بألوانك، وبعدها اكتب اسمك ورقم تليفونك.'));

        var accountType = roleOf();
        if (accountType === 'merchant' || !accountType) accountType = '';

        var roleRow = h('div', 'stack');
        roleRow.style.gap = '10px';
        [['groom', en ? 'Groom' : 'عريس', en ? 'Black & gold' : 'أسود وذهبي', 'rg-groom'],
         ['bride', en ? 'Bride' : 'عروسة', en ? 'Soft rose' : 'وردي هادي', 'rg-bride']].forEach(function (row) {
            var b = h('button', 'rg-card ' + row[3]);
            b.type = 'button';
            b.dataset.role = row[0];
            b.style.width = '100%';
            var sw = h('span', 'rg-swatch');
            b.appendChild(sw);
            var txt = h('span');
            txt.appendChild(h('b', '', row[1]));
            txt.appendChild(h('span', 'rg-sub2', row[2]));
            b.appendChild(txt);
            if (accountType === row[0]) b.className += ' is-on';
            b.addEventListener('click', function () {
                accountType = row[0];
                Array.prototype.forEach.call(roleRow.children, function (c) {
                    c.className = 'rg-card ' + (c.dataset.role === 'groom' ? 'rg-groom' : 'rg-bride');
                    if (c.dataset.role === row[0]) c.className += ' is-on';
                });
                /* الاختيار نفسه هو اللحظة اللي بنحفظ فيها الدور والثيم */
                S.settings.roleChosen = true;
                S.settings.pendingRole = row[0];
                S.settings.theme = row[0];
                save();
                applyTheme();
                paintBtn();
            });
            roleRow.appendChild(b);
        });
        card.appendChild(roleRow);

        var nameInput = textInput(en ? 'Your name' : 'اسمك', 'text', en ? 'Your name' : 'اكتب اسمك');
        var phoneInput = textInput(en ? 'Your phone' : 'رقم تليفونك', 'tel', '01xxxxxxxxx');
        if (S.profile) {
            if (S.profile.name) nameInput.input.value = S.profile.name;
            if (S.profile.phone) phoneInput.input.value = S.profile.phone;
        }
        card.appendChild(nameInput.wrap);
        card.appendChild(phoneInput.wrap);

        var citySel = h('select', 'select');
        var phOpt = h('option', '', en ? 'Choose your governorate (optional)' : 'اختار محافظتك (اختياري)');
        phOpt.value = '';
        citySel.appendChild(phOpt);
        GOVS.forEach(function (g) {
            var o = h('option', '', g[0]);
            o.value = g[0];
            citySel.appendChild(o);
        });
        if (S.profile && S.profile.city) citySel.value = S.profile.city;
        card.appendChild(field(en ? 'Your governorate' : 'محافظتك', citySel));

        var err = h('p', 'error', '');
        card.appendChild(err);
        var btn = h('button', 'btn btn-wide', en ? 'Start' : 'ابدأ');
        btn.type = 'button';
        card.appendChild(btn);

        function ready() {
            var name = nameInput.input.value.trim();
            var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '').replace(/^\+/, '');
            return !!accountType && name.length >= 2 && /^[0-9]{8,15}$/.test(phone);
        }
        function paintBtn() {
            btn.disabled = !ready();
            btn.style.opacity = btn.disabled ? '.55' : '1';
        }
        paintBtn();
        nameInput.input.addEventListener('input', paintBtn);
        phoneInput.input.addEventListener('input', paintBtn);

        btn.addEventListener('click', function () {
            err.textContent = '';
            var name = nameInput.input.value.trim();
            var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '');
            if (!accountType) { err.textContent = en ? 'Pick groom or bride first.' : 'اختار عريس ولا عروسة الأول.'; return; }
            if (name.length < 2) { nameInput.input.className = 'input bad'; err.textContent = t('required'); return; }
            if (!/^[0-9]{8,15}$/.test(phone.replace(/^\+/, ''))) { phoneInput.input.className = 'input bad'; err.textContent = t('phoneBad'); return; }
            S.profile = {
                name: name,
                phone: phone,
                accountType: accountType,
                partnerName: '',
                weddingDate: '',
                city: citySel.value || '',
                idNumber: ''
            };
            S.settings.roleChosen = true;
            S.settings.pendingRole = accountType;
            S.settings.theme = accountType;
            save();
            if (typeof syncProfile === 'function') syncProfile();
            applyTheme();
            toast((en ? 'Welcome ' : 'أهلاً ') + name);
            go('#/');
        });

        var merchantLink = h('button', 'merchant-link', en ? 'I am a merchant' : 'أنا تاجر');
        merchantLink.type = 'button';
        merchantLink.addEventListener('click', function () {
            accountType = 'merchant';
            S.settings.roleChosen = true;
            S.settings.pendingRole = 'merchant';
            S.settings.theme = 'merchant';
            save();
            applyTheme();
            paintBtn();
            toast(en ? 'Merchant account' : 'حساب تاجر');
        });
        card.appendChild(merchantLink);
        root.appendChild(card);
    };

    function field(labelText, node) {
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        wrap.appendChild(node);
        return wrap;
    }

    function textInput(labelText, type, placeholder) {
        if (type === 'date') return dateField(labelText);
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        var input = h('input', 'input');
        input.type = type;
        input.placeholder = placeholder || '';
        if (type === 'tel') input.inputMode = 'tel';
        wrap.appendChild(input);
        return { wrap: wrap, input: input };
    }

    /* تاريخ بصيغة يوم/شهر/سنة في كل المتصفحات: خانة نص ظاهرة + تقويم المتصفح وراها */
    var NATIVE_DATE_VALUE = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    function isoToDMY(iso) {
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
        return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
    }
    function dmyToISO(txt) {
        var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(txt || '').trim());
        if (!m) return '';
        var d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
        if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 1900) return '';
        var dt = new Date(Date.UTC(y, mo - 1, d));
        if (dt.getUTCDate() !== d || dt.getUTCMonth() !== mo - 1) return '';
        return String(y) + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d;
    }
    function dateField(labelText) {
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        var row = h('div', 'date-field');
        var vis = h('input', 'input date-text');
        vis.type = 'text';
        vis.setAttribute('inputmode', 'numeric');
        vis.setAttribute('autocomplete', 'off');
        vis.setAttribute('dir', 'ltr');
        vis.placeholder = 'dd/mm/yyyy';
        vis.maxLength = 10;
        var native = h('input', 'date-native');
        native.type = 'date';
        native.setAttribute('aria-label', 'calendar');
        native.setAttribute('tabindex', '-1');
        var btn = h('span', 'date-btn', '▾');
        row.appendChild(vis);
        row.appendChild(btn);
        row.appendChild(native);
        wrap.appendChild(row);

        var syncing = false;
        function paint() {
            if (syncing) return;
            syncing = true;
            vis.value = isoToDMY(NATIVE_DATE_VALUE.get.call(native));
            syncing = false;
        }
        Object.defineProperty(native, 'value', {
            configurable: true,
            get: function () { return NATIVE_DATE_VALUE.get.call(native); },
            set: function (v) {
                NATIVE_DATE_VALUE.set.call(native, v || '');
                paint();
            }
        });
        native.addEventListener('change', paint);
        native.addEventListener('input', paint);
        vis.addEventListener('input', function () {
            if (syncing) return;
            var raw = vis.value;
            if (raw.indexOf('/') === -1) {
                var dg = raw.replace(/[^0-9]/g, '').slice(0, 8);
                var out = dg.slice(0, 2);
                if (dg.length > 2) out += '/' + dg.slice(2, 4);
                if (dg.length > 4) out += '/' + dg.slice(4, 8);
                raw = out;
            }
            syncing = true;
            vis.value = raw.slice(0, 10);
            syncing = false;
            var iso = dmyToISO(vis.value);
            if (iso) {
                NATIVE_DATE_VALUE.set.call(native, iso);
                native.dispatchEvent(new Event('input', { bubbles: false }));
                native.dispatchEvent(new Event('change', { bubbles: false }));
            } else {
                NATIVE_DATE_VALUE.set.call(native, '');
            }
        });
        vis.addEventListener('blur', function () {
            var iso = dmyToISO(vis.value);
            if (!iso && vis.value) { vis.classList.add('bad'); } else { vis.classList.remove('bad'); }
            paint();
        });
        paint();
        return { wrap: wrap, input: native, visible: vis };
    }

    function pickAvatar() {
        var inp = h('input');
        inp.type = 'file';
        inp.accept = 'image/*';
        inp.style.display = 'none';
        inp.addEventListener('change', function () {
            var f = inp.files && inp.files[0];
            if (!f) return;
            shrinkImage(f, function (dataUrl) {
                S.profile.photo = dataUrl;
                save();
                toast(lang() === 'en' ? 'Photo saved' : 'صورتك اتحفظت');
                render();
            });
        });
        document.body.appendChild(inp);
        inp.click();
        setTimeout(function () { if (inp.parentNode) inp.parentNode.removeChild(inp); }, 60000);
    }

    /* ---------------- home ---------------- */

    var activeCat = 'all';

    routes['list'] = function (root) {
        var tot = totals();
        root.appendChild(h('h1', '', listLabel()));
        var head = h('div', 'card row');
        var headMain = h('div', 'item-main');
        headMain.appendChild(h('div', 'item-name', money(tot.total) + ' ' + cur() + ' · ' + itemsCount(S.items.length)));
        headMain.appendChild(h('div', 'item-sub', (Number(S.budget) || 0)
            ? ((lang() === 'en' ? 'Left in budget: ' : 'فاضل من الميزانية: ') + money(tot.left) + ' ' + cur())
            : (lang() === 'en' ? 'No budget set yet' : 'لسه محددتش ميزانية')));
        head.appendChild(headMain);
        var pdfBtn = h('button', 'btn btn-sm', lang() === 'en' ? 'Download PDF' : 'حمّل PDF');
        pdfBtn.type = 'button';
        pdfBtn.addEventListener('click', function () { downloadListPdf(pdfBtn); });
        head.appendChild(pdfBtn);
        root.appendChild(head);

        var miniRow = h('div', 'row row-wrap');
        var depBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Deposit record' : 'سجل العربون');
        depBtn.type = 'button';
        depBtn.addEventListener('click', function () { go('#/deposit'); });
        miniRow.appendChild(depBtn);
        var shareBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Send the list (view only)' : 'ابعت القايمة (قراءة بس)');
        shareBtn.type = 'button';
        shareBtn.addEventListener('click', function () { go('#/share'); });
        miniRow.appendChild(shareBtn);
        root.appendChild(miniRow);

        /* كام بند خلص من القايمة */
        var doneCount = S.items.filter(function (it) { return it.done; }).length;
        if (S.items.length) {
            var progCard = h('div', 'card stack');
            var progRow = h('div', 'row');
            progRow.appendChild(h('b', '', lang() === 'en' ? 'Ready items' : 'اللي خلص'));
            progRow.appendChild(h('div', 'spacer'));
            progRow.appendChild(h('span', 'tiny', doneCount + ' / ' + S.items.length + (lang() === 'en' ? ' items' : ' بند')));
            progCard.appendChild(progRow);
            var progBar = h('div', 'progress');
            var progFill = h('i');
            progFill.style.width = Math.round(doneCount / S.items.length * 100) + '%';
            progBar.appendChild(progFill);
            progCard.appendChild(progBar);
            root.appendChild(progCard);
        }

        /* القايمة المعيارية: تتحط مرة واحدة، وبتتضاف اللي ناقص منها بس */
        var prog = stdProgress();
        if (prog.added < prog.total) {
            var stdCard = h('div', 'card stack');
            stdCard.appendChild(h('h2', '', lang() === 'en' ? 'The standard list' : 'القايمة المعيارية'));
            stdCard.appendChild(h('p', 'muted', (lang() === 'en'
                ? 'Seventy items every Egyptian home starts with, sorted into the same sections. '
                : 'سبعين بند كل بيت مصري بيبدأ بيهم، مقسّمين على نفس الأقسام. ')
                + (prog.added
                    ? (lang() === 'en' ? 'You already have ' : 'عندك منهم ') + prog.added + '.'
                    : (lang() === 'en' ? 'Nothing added yet.' : 'لسه مضفتش حاجة.'))));
            var stdBtn = h('button', 'btn btn-soft btn-sm', (lang() === 'en'
                ? 'Add the ' + (prog.total - prog.added) + ' missing items'
                : 'ضيف الـ' + (prog.total - prog.added) + ' بند الناقصين'));
            stdBtn.type = 'button';
            stdBtn.addEventListener('click', function () { importStandardList(); });
            stdCard.appendChild(stdBtn);
            stdCard.appendChild(h('div', 'tiny', lang() === 'en'
                ? 'You can edit, rename or delete any of them, and they never overwrite what you already added.'
                : 'تقدر تعدّل أو تسمّي أو تشيل أي بند منهم، ومش بيلمس اللي انت ضفته بنفسك.'));
            root.appendChild(stdCard);
        }

        var chips = h('div', 'chips');
        var allChip = h('button', 'chip' + (activeCat === 'all' ? ' is-on' : ''), t('all'));
        allChip.type = 'button';
        allChip.addEventListener('click', function () { activeCat = 'all'; render(); });
        chips.appendChild(allChip);
        var missChip = h('button', 'chip' + (activeCat === 'todo' ? ' is-on' : ''),
            (lang() === 'en' ? 'Still missing' : 'ناقص إيه') + ' (' + (S.items.length - doneCount) + ')');
        missChip.type = 'button';
        missChip.addEventListener('click', function () { activeCat = 'todo'; render(); });
        chips.appendChild(missChip);
        CATS.forEach(function (c) {
            var chip = h('button', 'chip' + (activeCat === c.id ? ' is-on' : ''), c[lang()]);
            chip.type = 'button';
            chip.addEventListener('click', function () { activeCat = c.id; render(); });
            chips.appendChild(chip);
        });
        root.appendChild(chips);

        /* لو القايمة فاضية نعرض شاشة البداية مهما كان الفلتر */
        if (!S.items.length) activeCat = 'all';
        var shown = S.items.filter(function (it) {
            if (activeCat === 'todo') return !it.done;
            /* بند من غير قسم (بيانات قديمة أو جاية من نسخة تانية) مايختفيش من «الكل» */
            return activeCat === 'all' || !it.cat || it.cat === activeCat;
        });
        if (!shown.length && activeCat === 'todo') {
            var allDone = h('div', 'card stack');
            allDone.appendChild(h('b', '', lang() === 'en' ? 'Nothing is missing' : 'مفيش حاجة ناقصة'));
            allDone.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Every item in your list is marked ready.'
                : 'كل بند في قايمتك متعلّم إنه جاهز.'));
            root.appendChild(allDone);
            return;
        }
        if (!shown.length) {
            var empty = h('div', 'empty');
            empty.appendChild(h('div', 'empty-ico', '+'));
            empty.appendChild(h('b', '', lang() === 'en' ? 'Your list is empty' : 'قايمتك لسه فاضية'));
            empty.appendChild(h('span', '', lang() === 'en'
                ? 'Add the first item and Lina keeps the price, the invoice and the warranty for you.'
                : 'ابدأ بأول بند، وLina هتحفظ لك السعر والفاتورة والضمان.'));
            empty.style.cursor = 'pointer';
            empty.addEventListener('click', function () { openItem(null); });
            root.appendChild(empty);
            var emptyStd = h('button', 'btn btn-soft btn-wide', lang() === 'en'
                ? 'Or start from the 70 standard items'
                : 'أو ابدأ من القايمة المعيارية (٧٠ بند)');
            emptyStd.type = 'button';
            emptyStd.style.marginTop = '10px';
            emptyStd.addEventListener('click', function () { importStandardList(); });
            root.appendChild(emptyStd);
            return;
        }
        /* أي بند قسنه مش معروف (بيانات قديمة) ينزل تحت «مستلزمات تانية» بدل ما يختفي */
        var known = {};
        CATS.forEach(function (c) { known[c.id] = 1; });
        function catOf(it) { return known[it.cat] ? it.cat : 'other'; }
        CATS.forEach(function (c) {
            var group = shown.filter(function (it) { return catOf(it) === c.id; });
            if (!group.length) return;
            root.appendChild(h('div', 'cat-title', c[lang()]));
            group.forEach(function (it) { root.appendChild(itemRow(it)); });
        });
    };

    routes[''] = function (root) {
        var p = S.profile;
        if (p.accountType === 'merchant') {
            renderMerchantHome(root);
            return;
        }
        var tot = totals();

        if (window.__linaGuestClaim) {
            var claimCard = h('div', 'card stack');
            claimCard.appendChild(h('h2', '', lang() === 'en' ? 'A list on this phone' : 'في قايمة على الجهاز ده'));
            var guestName = (window.__linaGuestClaim.profile && window.__linaGuestClaim.profile.name) || '';
            claimCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'There is a list saved on this phone' + (guestName ? ' for ' + guestName : '') + '. Do you want to move it into this account?'
                : 'فيه قايمة محفوظة على التليفون ده' + (guestName ? ' لـ«' + guestName + '»' : '') + '. تحب تنقلها للحساب ده؟'));
            var claimRow = h('div', 'row row-wrap');
            var claimYes = h('button', 'btn btn-sm', lang() === 'en' ? 'Yes, move it here' : 'أيوه، انقلها');
            claimYes.type = 'button';
            claimYes.addEventListener('click', function () {
                var g = window.__linaGuestClaim;
                var session = getSession();
                g.claimedBy = session.userId;
                try { localStorage.setItem(bucketKey(), JSON.stringify(g)); } catch (e) {}
                try { localStorage.setItem(KEY + ':guest', JSON.stringify({ claimedBy: session.userId })); } catch (e) {}
                window.__linaGuestClaim = null;
                reloadState();
                toast(lang() === 'en' ? 'Moved into your account' : 'اتنقلت لحسابك');
            });
            claimRow.appendChild(claimYes);
            var claimNo = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'No, leave it' : 'لأ، سيبها');
            claimNo.type = 'button';
            claimNo.addEventListener('click', function () {
                try { localStorage.removeItem(KEY + ':guest'); } catch (e) {}
                window.__linaGuestClaim = null;
                render();
            });
            claimRow.appendChild(claimNo);
            claimCard.appendChild(claimRow);
            root.appendChild(claimCard);
        }

        if (!p.city) {
            var cityBanner = h('div', 'card stack');
            cityBanner.appendChild(h('h2', '', lang() === 'en' ? 'Pick your governorate' : 'اختار محافظتك'));
            var bannerSel = govSelect('');
            cityBanner.appendChild(bannerSel);
            var bannerBtn = h('button', 'btn btn-soft btn-sm', t('save'));
            bannerBtn.type = 'button';
            bannerBtn.addEventListener('click', function () {
                if (!bannerSel.value) { toast(lang() === 'en' ? 'Pick a governorate first.' : 'اختار محافظة الأول'); return; }
                S.profile.city = bannerSel.value;
                save();
                syncProfile();
                toast(t('saved'));
                render();
            });
            cityBanner.appendChild(bannerBtn);
            root.appendChild(cityBanner);
        }

        var hero = h('div', 'hero');
        var top = h('div', 'hero-top');
        var av = h('div', 'avatar');
        if (p.photo) {
            av.style.backgroundImage = 'url(' + p.photo + ')';
            av.style.backgroundSize = 'cover';
            av.style.backgroundPosition = 'center';
        } else {
            av.textContent = '';
        }
        av.style.cursor = 'pointer';
        av.title = lang() === 'en' ? 'Change my photo' : 'غيّر صورتي';
        av.addEventListener('click', function () { pickAvatar(); });
        top.appendChild(av);
        var who = h('div');
        who.appendChild(h('div', 'hero-name', p.name));
        who.appendChild(h('div', 'hero-meta', [p.phone, p.city].filter(Boolean).join(' · ')));
        top.appendChild(who);
        hero.appendChild(top);

        var boxes = h('div', 'money-row');
        [['budget', tot.budget], ['paid', tot.paid], ['left', tot.left]].forEach(function (pair) {
            var box = h('div', 'money-box');
            var isOver = pair[0] === 'left' && tot.over > 0;
            box.appendChild(h('span', '', isOver ? (lang() === 'en' ? 'Over budget' : 'تجاوز الميزانية') : t(pair[0])));
            box.appendChild(h('b', '', (tot.budget ? money(isOver ? tot.over : pair[1]) : '—') + (tot.budget ? ' ' + cur() : '')));
            if (isOver) box.style.color = 'var(--warn)';
            boxes.appendChild(box);
        });
        hero.appendChild(boxes);

        var bar = h('div', 'progress');
        var fill = h('i');
        fill.style.width = Math.min(100, tot.budget > 0 ? Math.round(tot.paid / tot.budget * 100) : 0) + '%';
        bar.appendChild(fill);
        hero.appendChild(bar);
        hero.appendChild(h('div', 'tiny', (lang() === 'en' ? 'List total: ' : 'إجمالي القايمة: ') + money(tot.total) + ' ' + cur() + ' · ' + itemsCount(S.items.length)));
        root.appendChild(hero);

        /* عدّاد الجواز: عدد الأيام لتاريخ الجواز، ولو مفيش تاريخ بنطلبه هنا */
        var wDate = (p.weddingDate ? String(p.weddingDate).slice(0, 10) : '');
        var daysLeft = null;
        if (wDate) {
            var wd = new Date(wDate + 'T00:00:00');
            if (!isNaN(wd.getTime())) {
                var today0 = new Date();
                today0.setHours(0, 0, 0, 0);
                daysLeft = Math.round((wd.getTime() - today0.getTime()) / 86400000);
            }
        }
        var cdCard = h('div', 'card stack countdown');
        if (daysLeft === null) {
            cdCard.appendChild(h('h2', '', lang() === 'en' ? 'Wedding countdown' : 'عدّاد الجواز'));
            cdCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Pick your wedding date and Lina counts the days and builds the month plan.'
                : 'حدّد تاريخ الجواز وLina هتعدّ الأيام وتعمل لك خطة الشهر.'));
            var cdField = dateField(lang() === 'en' ? 'Wedding date' : 'تاريخ الجواز');
            var cdInput = cdField.input;
            cdCard.appendChild(cdField.wrap);
            var cdSave = h('button', 'btn btn-soft btn-sm', t('save'));
            cdSave.type = 'button';
            cdSave.addEventListener('click', function () {
                if (!cdInput.value) { toast(lang() === 'en' ? 'Pick a date first.' : 'اختار تاريخ الأول'); return; }
                S.profile.weddingDate = cdInput.value;
                save();
                syncProfile();
                toast(t('saved'));
                render();
            });
            cdCard.appendChild(cdSave);
        } else {
            var cdTop = h('div', 'row cd-row');
            cdTop.appendChild(h('div', 'cd-num', String(Math.abs(daysLeft))));
            var cdSide = h('div', 'item-main');
            cdSide.appendChild(h('div', 'cd-label', daysLeft > 0
                ? (lang() === 'en' ? (daysLeft === 1 ? 'day to go' : 'days to go') : 'يوم فاضل على الفرح')
                : (daysLeft === 0
                    ? (lang() === 'en' ? 'The day is here' : 'النهاردة الفرح ❤️')
                    : (lang() === 'en' ? 'days since the wedding' : 'يوم عدّوا على الفرح'))));
            cdSide.appendChild(h('div', 'item-sub', formatDeedDate(wDate, false)));
            cdTop.appendChild(cdSide);
            cdCard.appendChild(cdTop);
        }
        root.appendChild(cdCard);

        var budCard = h('div', 'card row');
        var budMain = h('div', 'item-main');
        budMain.appendChild(h('div', 'item-name', lang() === 'en' ? 'My budget' : 'ميزانيتي'));
        var budInput = h('input', 'input');
        budInput.type = 'number';
        budInput.placeholder = lang() === 'en' ? 'Write any amount' : 'اكتب أي مبلغ';
        budInput.value = S.budget ? String(S.budget) : '';
        budMain.appendChild(budInput);
        budCard.appendChild(budMain);
        var budSave = h('button', 'btn btn-soft btn-sm', t('save'));
        budSave.type = 'button';
        budSave.addEventListener('click', function () {
            S.budget = Number(budInput.value) || 0;
            save();
            toast(t('saved'));
            render();
        });
        budCard.appendChild(budSave);
        root.appendChild(budCard);

        /* مين دفع إيه: مجموع اللي اتدفع واللي لسه على كل واحد */
        var byWho = {};
        S.items.forEach(function (it) {
            var nm = (it.who || '').trim();
            if (!nm) return;
            var line = (Number(it.price) || 0) * (Number(it.qty) || 1);
            var b = byWho[nm] || (byWho[nm] = { paid: 0, rest: 0, n: 0 });
            if (it.paid) b.paid += line; else b.rest += line;
            b.n++;
        });
        var whoNames2 = Object.keys(byWho).sort(function (a, b) {
            return (byWho[b].paid + byWho[b].rest) - (byWho[a].paid + byWho[a].rest);
        });
        if (whoNames2.length) {
            var whoCard = h('div', 'card stack');
            whoCard.appendChild(h('h2', '', lang() === 'en' ? 'Who paid what' : 'مين دفع إيه'));
            whoNames2.slice(0, 6).forEach(function (nm) {
                var b = byWho[nm];
                var r = h('div', 'row');
                r.appendChild(h('span', '', nm));
                r.appendChild(h('span', 'tiny', itemsCount(b.n)));
                r.appendChild(h('div', 'spacer'));
                var cell = h('span', 'tiny');
                cell.appendChild(h('b', '', (lang() === 'en' ? 'paid ' : 'دفع ') + money(b.paid) + ' ' + cur()));
                if (b.rest) cell.appendChild(document.createTextNode((lang() === 'en' ? ' · left ' : ' · عليه ') + money(b.rest)));
                r.appendChild(cell);
                whoCard.appendChild(r);
            });
            if (whoNames2.length > 6) whoCard.appendChild(h('div', 'tiny', (lang() === 'en' ? 'and ' : 'و') + (whoNames2.length - 6) + (lang() === 'en' ? ' more' : ' كمان')));
            whoCard.appendChild(h('div', 'tiny', lang() === 'en'
                ? 'The name comes from the "who pays" field in each item.'
                : 'الاسم جاي من خانة «مين هيدفع» في كل بند.'));
            root.appendChild(whoCard);
        }

        /* خطة الشهر: اللي لسه فاضل، والمبلغ اللي محتاج تدفعه كل شهر عشان تخلص في المعاد */
        var leftItems = S.items.filter(function (it) { return !it.done; });
        if (S.items.length) {
            var leftSum = 0;
            leftItems.forEach(function (it) { leftSum += (Number(it.price) || 0) * (Number(it.qty) || 1); });
            var planCard = h('div', 'card stack');
            planCard.appendChild(h('h2', '', lang() === 'en' ? 'This month plan' : 'خطة الشهر'));
            planCard.appendChild(h('div', 'item-sub', (lang() === 'en' ? 'Still missing: ' : 'فاضل ')
                + itemsCount(leftItems.length) + ' · ' + money(leftSum) + ' ' + cur()));
            if (daysLeft !== null && daysLeft > 0) {
                var monthsLeft = Math.max(1, Math.ceil(daysLeft / 30));
                var perMonth = Math.round(leftSum / monthsLeft);
                planCard.appendChild(h('div', 'item-sub', lang() === 'en'
                    ? 'To finish on time: ' + money(perMonth) + ' EGP a month for ' + monthsLeft + (monthsLeft === 1 ? ' month' : ' months')
                    : 'عشان تخلص في المعاد: ' + money(perMonth) + ' ج.م كل شهر لمدة ' + monthsLeft + (monthsLeft === 1 ? ' شهر' : ' شهور')));
            }
            var pick = leftItems.slice().sort(function (a, b) {
                if (!!b.priority !== !!a.priority) return b.priority ? 1 : -1;
                return ((Number(b.price) || 0) * (Number(b.qty) || 1)) - ((Number(a.price) || 0) * (Number(a.qty) || 1));
            }).slice(0, 5);
            if (pick.length) {
                planCard.appendChild(h('div', 'tiny', lang() === 'en' ? 'Start with these:' : 'ابدأ بدول:'));
                pick.forEach(function (it) {
                    var r = h('div', 'row plan-row');
                    var nm = h('span', 'tiny', itemName(it));
                    nm.setAttribute('dir', 'auto');
                    nm.style.flex = '1';
                    nm.style.minWidth = '0';
                    r.appendChild(nm);
                    if (it.priority) r.appendChild(h('span', 'badge warn', t('priority')));
                    r.appendChild(h('span', 'tiny', money((Number(it.price) || 0) * (Number(it.qty) || 1)) + ' ' + cur()));
                    planCard.appendChild(r);
                });
            }
            root.appendChild(planCard);
        }

        var actions = h('div', 'row row-wrap');
        actions.style.margin = '18px 0 8px';
        var add = h('button', 'btn');
        add.type = 'button';
        add.appendChild(svg(ICON.plus));
        add.appendChild(h('span', '', t('addItem')));
        add.addEventListener('click', function () { openItem(null); });
        actions.appendChild(add);
        var showList = h('button', 'btn btn-soft');
        showList.type = 'button';
        showList.textContent = lang() === 'en' ? 'Show the list' : 'اعرض القايمة';
        showList.addEventListener('click', function () { go('#/list'); });
        actions.appendChild(showList);
        root.appendChild(actions);

        var hint = h('p', 'muted', lang() === 'en'
            ? 'The list itself opens on its own screen: show it, review it, or download the PDF from there.'
            : 'القايمة نفسها ليها شاشة لوحدها: اعرضها أو راجعها أو حمّل الـPDF من هناك.');
        root.appendChild(hint);
    };

    function renderMerchantHome(root) {
        var p = S.profile;
        var hero = h('div', 'hero');
        var top = h('div', 'hero-top');
        top.appendChild(h('div', 'avatar', (p.name || 'ت').trim().charAt(0)));
        var who = h('div');
        who.appendChild(h('div', 'hero-name', p.name));
        who.appendChild(h('div', 'hero-meta', p.phone || ''));
        who.appendChild(h('div', 'tiny', lang() === 'en' ? 'Merchant account' : 'حساب تاجر'));
        top.appendChild(who);
        top.appendChild(h('div', 'spacer'));
        var gear = h('button', 'icon-btn');
        gear.type = 'button';
        gear.appendChild(svg(ICON.settings));
        gear.addEventListener('click', function () { go('#/settings'); });
        top.appendChild(gear);
        hero.appendChild(top);

        var loading = h('div', 'tiny', lang() === 'en' ? 'Loading your shop…' : 'بنجيب متجرك…');
        hero.appendChild(loading);
        root.appendChild(hero);

        var actions = h('div', 'row row-wrap');
        actions.style.margin = '14px 0';
        var shopBtn = h('button', 'btn', lang() === 'en' ? 'My shop' : 'متجري');
        shopBtn.type = 'button';
        shopBtn.addEventListener('click', function () { go('#/market'); });
        actions.appendChild(shopBtn);
        var browseBtn = h('button', 'btn btn-ghost', lang() === 'en' ? 'Browse the market' : 'اتفرج على السوق');
        browseBtn.type = 'button';
        browseBtn.addEventListener('click', function () { go('#/market'); });
        actions.appendChild(browseBtn);
        root.appendChild(actions);

        var stats = h('div', 'stack');
        root.appendChild(stats);

        myShop().then(function (shop) {
            loading.remove();
            if (!shop) {
                var empty = h('div', 'empty');
                empty.appendChild(h('div', 'empty-ico', '+'));
                empty.appendChild(h('b', '', lang() === 'en' ? 'Create your shop' : 'اعمل متجرك'));
                empty.appendChild(h('span', '', lang() === 'en'
                    ? 'Add your business name, area and phone so customers can find you.'
                    : 'ضيف اسم النشاط والمنطقة والتليفون عشان العملاء يلاقوك.'));
                var create = h('button', 'btn', lang() === 'en' ? 'Create my shop' : 'اعمل متجري');
                create.type = 'button';
                create.addEventListener('click', function () { openShopSheet(null); });
                empty.appendChild(create);
                stats.appendChild(empty);
                return;
            }
            var box = h('div', 'money-row');
            [['products', (shop.merchant_products || []).length], ['published', shop.published ? 1 : 0]].forEach(function (pair) {
                var b = h('div', 'money-box');
                b.appendChild(h('span', '', pair[0] === 'products'
                    ? (lang() === 'en' ? 'Products' : 'منتجات')
                    : (lang() === 'en' ? 'Published' : 'منشور')));
                b.appendChild(h('b', '', pair[0] === 'published' ? (pair[1] ? (lang() === 'en' ? 'Yes' : 'أيوه') : (lang() === 'en' ? 'No' : 'لأ')) : money(pair[1])));
                box.appendChild(b);
            });
            var card = h('div', 'card stack');
            card.appendChild(h('h2', '', shop.business_name));
            card.appendChild(h('p', 'muted', [shopCatName(shop.category), shop.area, shop.city, shop.phone].filter(Boolean).join(' · ')));
            card.appendChild(box);
            var addBtn = h('button', 'btn btn-wide', t('addProduct'));
            addBtn.type = 'button';
            addBtn.addEventListener('click', function () { openProductForm(shop.id); });
            card.appendChild(addBtn);
            stats.appendChild(card);

            (shop.merchant_products || []).forEach(function (pr) {
                var row = h('div', 'card row');
                if (pr.image_url) {
                    var im = h('img', 'thumb');
                    im.src = pr.image_url;
                    row.appendChild(im);
                }
                var main = h('div', 'item-main');
                main.appendChild(h('div', 'item-name', pr.name));
                var sub = h('div', 'item-sub');
                var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                main.appendChild(sub);
                row.appendChild(main);
                var pacts = h('div', 'row row-wrap');
                var editP = h('button', 'btn btn-ghost btn-sm', t('edit'));
                editP.type = 'button';
                editP.addEventListener('click', function () { openProductForm(shop.id, pr); });
                pacts.appendChild(editP);
                var delP = h('button', 'btn btn-ghost btn-sm', t('remove'));
                delP.type = 'button';
                delP.addEventListener('click', function () {
                    if (!confirm(lang() === 'en' ? 'Delete this product?' : 'تحذف المنتج ده؟')) return;
                    delP.disabled = true;
                    deleteShopProduct(pr.id).then(function (res) {
                        delP.disabled = false;
                        if (!res.ok) { toast('مش قادر أحذف المنتج دلوقتي. جرّب تاني.'); return; }
                        toast(t('deleted'));
                        render();
                    });
                });
                pacts.appendChild(delP);
                row.appendChild(pacts);
                stats.appendChild(row);
            });
        });
    }

    function itemRow(it) {
        var row = h('div', 'item' + (it.done ? ' is-done' : ''));
        var tick = h('button', 'tick' + (it.done ? ' is-on' : ''), it.done ? '✓' : '');
        tick.type = 'button';
        tick.setAttribute('aria-label', lang() === 'en' ? 'Mark as ready' : 'اتجهّز');
        tick.addEventListener('click', function (e) {
            e.stopPropagation();
            it.done = !it.done;
            save();
            render();
        });
        row.appendChild(tick);
        var main = h('div', 'item-main');
        var name = h('div', 'item-name');
        name.appendChild(h('span', 'nm-txt', itemName(it)));
        if (it.done) name.appendChild(h('span', 'badge ok', lang() === 'en' ? 'Ready' : 'جاهز'));
        if (it.priority) name.appendChild(h('span', 'badge warn', t('priority')));
        main.appendChild(name);
        var sub = h('div', 'item-sub');
        sub.appendChild(h('span', '', t('qty') + ': ' + money(it.qty || 1)));
        if (it.who) sub.appendChild(h('span', '', it.who));
        if (it.pricedAt) sub.appendChild(h('span', 'tiny', (lang() === 'en' ? 'priced ' : 'السعر بتاريخ ') + formatDeedDate(String(it.pricedAt).slice(0, 10), false)));
        if (it.invoice) sub.appendChild(h('span', '', '📎 ' + t('invoice')));
        if (it.warranty && (it.warranty.until || it.warranty.years || it.warranty.place)) {
            var wUntil = it.warranty.until ? String(it.warranty.until).slice(0, 10) : '';
            var wTxt = '';
            if (wUntil) {
                wTxt = (lang() === 'en' ? 'Warranty to ' : 'ضمان لحد ') + formatDeedDate(wUntil, false);
                var wDays = Math.ceil((new Date(wUntil + 'T23:59:59').getTime() - Date.now()) / 86400000);
                if (wDays < 0) sub.appendChild(h('span', 'badge danger', lang() === 'en' ? 'Warranty ended' : 'الضمان خلص'));
                else if (wDays <= 30) sub.appendChild(h('span', 'badge warn', lang() === 'en' ? 'Warranty ends soon' : 'الضمان قرب يخلص'));
            } else if (it.warranty.years) {
                wTxt = money(it.warranty.years) + ' ' + (lang() === 'en' ? 'y warranty' : 'سنة ضمان');
            }
            if (it.warranty.place) wTxt += (wTxt ? ' · ' : '') + it.warranty.place;
            if (wTxt) sub.appendChild(h('span', '', '🛡 ' + wTxt));
        }
        if (it.history && it.history.length) sub.appendChild(h('span', 'badge', '↕ ' + it.history.length));
        main.appendChild(sub);
        row.appendChild(main);
        var price = h('div', 'item-price', it.price ? money(it.price) : '—');
        row.appendChild(price);
        if (it.paid) row.appendChild(h('span', 'badge ok', t('paidFlag')));
        var editHint = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Edit' : 'تعديل');
        editHint.type = 'button';
        editHint.addEventListener('click', function (e) {
            e.stopPropagation();
            openItem(it.id);
        });
        row.appendChild(editHint);
        row.addEventListener('click', function () { openItem(it.id); });
        return row;
    }

    /* ---------------- item editor ---------------- */

    function openItem(id) {
        var existing = null;
        for (var i = 0; i < S.items.length; i++) if (S.items[i].id === id) existing = S.items[i];
        var draft = existing ? JSON.parse(JSON.stringify(existing)) : {
            id: uid(), name: '', cat: activeCat === 'all' ? 'other' : activeCat, qty: 1, price: 0,
            who: '', paid: false, priority: false, note: '', invoice: null, warranty: { years: '', place: '' }, history: []
        };

        openSheet(existing ? t('edit') : t('addItem'), function (sheet, close) {
            var nameInput = textInput(t('itemName'), 'text', '');
            nameInput.input.value = draft.name;
            sheet.appendChild(nameInput.wrap);

            var catSel = h('select', 'select');
            CATS.forEach(function (c) {
                var o = h('option', '', c[lang()]);
                o.value = c.id;
                if (draft.cat === c.id) o.selected = true;
                catSel.appendChild(o);
            });
            sheet.appendChild(field(t('category'), catSel));

            var goldRow = h('div', 'row');
            var gramsInput = textInput(lang() === 'en' ? 'Weight (gram)' : 'الوزن (جرام)', 'number', '');
            gramsInput.input.value = (draft.gold && draft.gold.grams) || '';
            var karatSel = h('select', 'select');
            ['18', '21', '24'].forEach(function (k) {
                var ko = h('option', '', k);
                ko.value = k;
                if (draft.gold && String(draft.gold.karat) === k) ko.selected = true;
                karatSel.appendChild(ko);
            });
            goldRow.appendChild(gramsInput.wrap);
            goldRow.appendChild(field(lang() === 'en' ? 'Karat' : 'العيار', karatSel));
            var goldField = field(lang() === 'en' ? 'Gold details' : 'بيانات الدهب (وزن وعيار)', goldRow);
            goldField.style.display = draft.cat === 'gold' ? '' : 'none';
            catSel.addEventListener('change', function () {
                goldField.style.display = catSel.value === 'gold' ? '' : 'none';
            });
            sheet.appendChild(goldField);

            var row1 = h('div', 'row');
            var qtyInput = textInput(t('qty'), 'number', '1');
            qtyInput.input.value = draft.qty || 1;
            var priceInput = textInput(t('price'), 'number', '0');
            priceInput.input.value = draft.price || '';
            row1.appendChild(qtyInput.wrap);
            row1.appendChild(priceInput.wrap);
            sheet.appendChild(row1);

            var whoInput = textInput(t('who'), 'text', '');
            whoInput.input.value = draft.who || '';
            var whoNames = [];
            S.items.forEach(function (x) {
                var n = (x.who || '').trim();
                if (n && whoNames.indexOf(n) < 0) whoNames.push(n);
            });
            /* دايمًا combobox: أسماء البنود السابقة + صاحب الحساب + الشريك */
            [ (S.profile && S.profile.name) || '', (S.profile && (S.profile.partnerLinkedWith || S.profile.partnerName)) || '' ].forEach(function (n) {
                n = String(n || '').trim();
                if (n && whoNames.indexOf(n) < 0) whoNames.push(n);
            });
            var dl = document.createElement('datalist');
            dl.id = 'lina-who-list';
            whoNames.slice(0, 12).forEach(function (n) {
                var o = document.createElement('option');
                o.value = n;
                dl.appendChild(o);
            });
            sheet.appendChild(dl);
            whoInput.input.setAttribute('list', 'lina-who-list');
            whoInput.input.setAttribute('autocomplete', 'off');
            sheet.appendChild(whoInput.wrap);

            var paidWrap = h('label', 'row');
            var paidBox = h('input');
            paidBox.type = 'checkbox';
            paidBox.checked = !!draft.paid;
            paidWrap.appendChild(paidBox);
            paidWrap.appendChild(h('span', '', t('paidFlag')));
            sheet.appendChild(paidWrap);

            var prioWrap = h('label', 'row');
            var prioBox = h('input');
            prioBox.type = 'checkbox';
            prioBox.checked = !!draft.priority;
            prioWrap.appendChild(prioBox);
            prioWrap.appendChild(h('span', '', t('priority')));
            sheet.appendChild(prioWrap);

            var doneWrap = h('label', 'row');
            var doneBox = h('input');
            doneBox.type = 'checkbox';
            doneBox.checked = !!draft.done;
            doneWrap.appendChild(doneBox);
            doneWrap.appendChild(h('span', '', lang() === 'en' ? 'Ready (bought / done)' : 'اتجهّز (اتشترى أو خلص)'));
            sheet.appendChild(doneWrap);

            var wy = textInput(lang() === 'en' ? 'Warranty until' : 'الضمان لحد امتى', 'date', '');
            wy.input.value = (draft.warranty && draft.warranty.until) || '';
            var wp = textInput(t('warrantyPlace'), 'text', '');
            wp.input.value = draft.warranty && draft.warranty.place || '';
            var war = h('div', 'row');
            war.appendChild(wy.wrap);
            war.appendChild(wp.wrap);
            sheet.appendChild(field(t('warranty'), war));

            var invRow = h('div', 'row');
            var invBtn = h('button', 'btn btn-soft btn-sm', draft.invoice ? t('invoiceChange') : t('invoiceAdd'));
            invBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*,application/pdf';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                if (f.size > 12 * 1024 * 1024) { toast(lang() === 'en' ? 'File is bigger than 12MB' : 'الملف أكبر من 12 ميجا'); return; }
                var reader = new FileReader();
                reader.onload = function () {
                    var id = newInvId();
                    invPut(id, { name: f.name, type: f.type, data: String(reader.result) }).then(function () {
                        if (draft.invoice && draft.invoice.id) { invRemoveRemote(draft.invoice); invDel(draft.invoice.id); }
                        draft.invoice = { name: f.name, type: f.type, id: id };
                        invBtn.textContent = t('invoiceChange');
                        paintInvoice(sheet.querySelector('.lp-inv-preview'), draft.invoice);
                        toast(t('saved'));
                        /* بنرفع نسخة على السيرفر كمان، والنسخة المحلية بتفضل زي ما هي */
                        invUpload(id, { name: f.name, type: f.type, data: String(reader.result) });
                    }).catch(function () {
                        // لو التخزين الكبير مش متاح، نحفظ الفاتورة جوه البند نفسه بدل ما تضيع
                        draft.invoice = { name: f.name, type: f.type, data: String(reader.result) };
                        invBtn.textContent = t('invoiceChange');
                        paintInvoice(sheet.querySelector('.lp-inv-preview'), draft.invoice);
                        toast(lang() === 'en' ? 'Saved with the item' : 'الفاتورة اتحفظت مع البند');
                    });
                };
                reader.onerror = function () { toast(lang() === 'en' ? 'Could not read that file' : 'مش قادر أقرا الملف ده'); };
                reader.readAsDataURL(f);
            });
            invBtn.addEventListener('click', function () { fileInput.click(); });
            invRow.appendChild(invBtn);
            invRow.appendChild(fileInput);
            if (draft.invoice) {
                var rm = h('button', 'btn btn-ghost btn-sm', t('remove'));
                rm.type = 'button';
                rm.addEventListener('click', function () {
                    if (draft.invoice) { invRemoveRemote(draft.invoice); if (draft.invoice.id) invDel(draft.invoice.id); }
                    draft.invoice = null;
                    invBtn.textContent = t('invoiceAdd');
                    paintInvoice(sheet.querySelector('.lp-inv-preview'), null);
                    rm.remove();
                });
                invRow.appendChild(rm);
            }
            sheet.appendChild(field(t('invoice'), invRow));
            var invPreview = h('div', 'row lp-inv-preview');
            paintInvoice(invPreview, draft.invoice);
            sheet.appendChild(invPreview);

            if (draft.history && draft.history.length) {
                var hist = h('div', 'stack');
                hist.appendChild(h('h3', '', t('history')));
                var myId = (getSession() || {}).userId || '';
                draft.history.slice().reverse().forEach(function (ev) {
                    var line = t('priceChanged').replace('{from}', money(ev.from)).replace('{to}', money(ev.to))
                        + ' · ' + new Date(ev.at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn');
                    if (ev.by) {
                        line += ' · ' + (lang() === 'en' ? 'by ' : 'غيّره: ')
                            + (ev.byId && ev.byId === myId ? (lang() === 'en' ? 'you' : 'إنت') : ev.by);
                    }
                    hist.appendChild(h('div', 'kv', line));
                });
                sheet.appendChild(hist);
            }

            var err = h('p', 'error', '');
            sheet.appendChild(err);

            var saveBtn = h('button', 'btn btn-wide', t('save'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('itemNameRequired'); return; }
                var newPrice = Number(priceInput.input.value) || 0;
                if (existing && Number(existing.price) !== newPrice) {
                    draft.history = (draft.history || []).concat([{
                        at: new Date().toISOString(),
                        from: Number(existing.price) || 0,
                        to: newPrice,
                        by: (S.profile && S.profile.name) || '',
                        byId: (getSession() || {}).userId || ''
                    }]);
                }
                draft.name = name;
                var stdRef = draft.std ? stdItem(draft.std) : null;
                if (stdRef && name !== stdRef.ar && name !== stdRef.en) delete draft.std;
                draft.done = doneBox.checked;
                draft.cat = catSel.value;
                draft.qty = Number(qtyInput.input.value) || 1;
                draft.price = newPrice;
                draft.gold = catSel.value === 'gold'
                    ? { grams: Number(gramsInput.input.value) || 0, karat: karatSel.value }
                    : null;
                if (!draft.pricedAt || (existing && Number(existing.price) !== newPrice)) draft.pricedAt = new Date().toISOString();
                draft.who = whoInput.input.value.trim();
                draft.paid = paidBox.checked;
                draft.priority = prioBox.checked;
                draft.warranty = {
                    until: wy.input.value || '',
                    years: (draft.warranty && draft.warranty.years) || '',
                    place: wp.input.value.trim()
                };

                if (existing) {
                    for (var i = 0; i < S.items.length; i++) if (S.items[i].id === existing.id) S.items[i] = draft;
                } else {
                    S.items.push(draft);
                }
                save();
                if (LINK.id) {
                    if (existing && Number(existing.price) !== newPrice) syncLogPrice(draft, Number(existing.price) || 0, newPrice);
                    syncPushItem(draft);
                }
                close();
                toast(t('itemSaved'));
                render();
                /* الفاتورة بتترفع للسيرفر بعد الحفظ، عشان البند يكون اتحفظ خلاص والتحديث يثبت */
                if (draft.invoice && draft.invoice.id && !draft.invoice.remote) {
                    (function (invId) {
                        invGet(invId).then(function (rec) {
                            if (rec && rec.data) invUpload(invId, rec);
                        }).catch(function () {});
                    })(draft.invoice.id);
                }
            });
            sheet.appendChild(saveBtn);

            if (existing) {
                var del = h('button', 'btn btn-danger btn-wide', t('remove'));
                del.type = 'button';
                del.addEventListener('click', function () {
                    if (!confirm(lang() === 'en' ? 'Delete this item for good?' : 'تحذف البند ده خالص؟')) return;
                    S.items = S.items.filter(function (x) { return x.id !== existing.id; });
                    save();
                    if (LINK.id) syncDeleteItem(existing.id);
                    close();
                    toast(t('deleted'));
                    render();
                });
                sheet.appendChild(del);
            }
        });
    }

    /* ---------------- profile sheet ---------------- */

    function openProfile() {
        var p = S.profile;
        openSheet(t('profile'), function (sheet, close) {
            var nameInput = textInput(t('name'), 'text', '');
            nameInput.input.value = p.name || '';
            var phoneInput = textInput(t('phone'), 'tel', '');
            phoneInput.input.value = p.phone || '';
            var idInput = textInput(t('docId'), 'text', '');
            idInput.input.value = p.idNumber || '';
            var citySel = govSelect(p.city || '');
            var dateInput = textInput(t('weddingDate'), 'date', '');
            dateInput.input.value = p.weddingDate || '';
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(phoneInput.wrap);
            sheet.appendChild(idInput.wrap);
            sheet.appendChild(field(lang() === 'en' ? 'Your governorate' : 'محافظتك', citySel));
            sheet.appendChild(dateInput.wrap);

            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('save'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                p.name = name;
                p.phone = phoneInput.input.value.trim();
                p.idNumber = idInput.input.value.trim();
                if (citySel.value) p.city = citySel.value;
                p.weddingDate = dateInput.input.value;
                save();
                syncProfile();
                close();
                toast(t('saved'));
                render();
            });
            sheet.appendChild(saveBtn);
        });
    }

    /* ---------------- settings ---------------- */

    function buildPartnerCard() {
        var p = S.profile || {};
        if (LINK.checked && !LINK.id && (p.partnerLinkedWith || p.partnerFrom) && !LINK.clearedOnce) {
            /* السيرفر بيقول مفيش ربط خلاص: بنمسح الأثر القديم قبل ما نرسم الشاشة */
            LINK.clearedOnce = true;
            clearPartnerLocal();
            p = S.profile || {};
        }
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', t('partner')));
        card.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Every person has their own account: their own email and the 6-digit code that comes to it. The invite link never opens a shared account - it only takes your partner to make their own account, and the two accounts link only after both agree. Your list, photos and invoices are not visible to anyone else, not even your partner.'
            : 'كل واحد ليه حسابه هو بإيميله. لينك الدعوة مش بيفتح حساب مشترك — بيوصّل شريكك إنه يعمل حسابه هو بنفسه، والربط بين الحسابين بيحصل بموافقة الطرفين بس. قايمتك وصورك وفواتيرك محدش بيشوفها، ولا شريكك نفسه.'));
        if (p.partnerName) {
            card.appendChild(h('div', 'kv', p.partnerName + ' · ' + (p.partnerPhone || '')));
            if (p.inviteCode) {
                card.appendChild(h('div', 'kv', t('inviteCode') + ': ' + p.inviteCode));
                card.appendChild(h('p', 'muted', t('partnerPending')));
            } else {
                card.appendChild(h('p', 'muted', lang() === 'en' ? 'Add your partner phone so we can make the invite code.' : 'كمّل رقم شريكك عشان نعمل كود الدعوة.'));
            }
            if (p.inviteCode) {
                var wa = h('a', 'btn btn-soft', t('shareWhatsapp'));
                wa.href = whatsappLink(p);
                wa.target = '_blank';
                wa.rel = 'noopener';
                card.appendChild(wa);
            }
            var unlinkBtn = h('button', 'btn btn-danger btn-sm', t('unlink'));
            unlinkBtn.type = 'button';
            unlinkBtn.addEventListener('click', function () {
                if (!confirm(t('unlinkAsk'))) return;
                linkUnlink().then(function (res) {
                    if (!res || !res.ok) { toast(lang() === 'en' ? 'Could not unlink now. Try again.' : 'مش قادرين نفك الربط دلوقتي. جرّب تاني.'); return; }
                    S.profile.partnerName = '';
                    S.profile.partnerPhone = '';
                    S.profile.inviteCode = '';
                    S.profile.partnerFrom = null;
                    S.profile.partnerLinkedWith = '';
                    save();
                    toast(lang() === 'en' ? 'Unlinked' : 'اتفك الربط');
                    render();
                });
            });
            card.appendChild(unlinkBtn);
            var changeBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Change partner details' : 'تعديل بيانات الشريك');
            changeBtn.type = 'button';
            changeBtn.addEventListener('click', openPartnerSheet);
            card.appendChild(changeBtn);
        } else {
            var addP = h('button', 'btn btn-soft', t('addPartner'));
            addP.type = 'button';
            addP.addEventListener('click', openPartnerSheet);
            card.appendChild(addP);
        }
        var haveCode = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'I have an invite code' : 'عندي كود دعوة');
        haveCode.type = 'button';
        haveCode.addEventListener('click', openAcceptInvite);
        card.appendChild(haveCode);
        if (p.partnerLinkedWith) {
            card.appendChild(h('p', 'ok', (lang() === 'en' ? 'Linked with ' : 'مربوط مع ') + p.partnerLinkedWith
                + (lang() === 'en' ? '. The list is one for both of you now.' : '. القايمة بقت واحدة للطرفين.')));
        }
        if (p.partnerFrom && p.partnerFrom.code) {
            card.appendChild(h('div', 'kv', (lang() === 'en' ? 'Linked with code ' : 'مربوط بكود ') + p.partnerFrom.code + (p.partnerFrom.ownerName ? ' — ' + p.partnerFrom.ownerName : '')));
            card.appendChild(h('p', 'muted', lang() === 'en' ? 'You accepted this link yourself. Nothing of yours is shared.' : 'الربط ده إنت اللي قبلته بنفسك. مفيش أي حاجة من بياناتك بتتشارك.'));
            var unlink = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Remove the link' : 'إلغاء الربط');
            unlink.type = 'button';
            unlink.addEventListener('click', function () {
                S.profile.partnerFrom = null;
                S.profile.partnerName = '';
                S.profile.partnerPhone = '';
                S.profile.inviteCode = '';
                save();
                toast(lang() === 'en' ? 'Link removed. Access is cut now.' : 'الربط اتلغى. الوصول اتقطع دلوقتي.');
                render();
            });
            card.appendChild(unlink);
        }
        return card;
    }

    routes['log'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'Warranty and invoice photos' : 'الضمان وصور الفواتير'));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Every warranty you recorded, and every price change, in one place.'
            : 'كل ضمان سجلته، وكل تغيير في الأسعار، في مكان واحد.'));

        var warCard = h('div', 'card stack');
        warCard.appendChild(h('h2', '', lang() === 'en' ? 'Warranties' : 'الضمان'));
        var withWarranty = S.items.filter(function (it) { return it.warranty && (it.warranty.years || it.warranty.place); });
        if (!withWarranty.length) {
            warCard.appendChild(h('p', 'muted', lang() === 'en' ? 'No warranty recorded yet. Add it from any item.' : 'مفيش ضمان متسجل لسه. ضيفه من أي بند.'));
        } else {
            withWarranty.forEach(function (it) {
                var years = Number(it.warranty.years) || 0;
                var line = h('div', 'kv');
                var txt = it.name;
                if (years) {
                    var base = it.pricedAt ? new Date(it.pricedAt) : null;
                    if (base) {
                        var end = new Date(base);
                        end.setFullYear(end.getFullYear() + years);
                        var left = Math.round((end - new Date()) / 86400000);
                        txt += ' · ' + years + (lang() === 'en' ? ' year(s)' : ' سنة') + ' · ' + (lang() === 'en' ? 'ends ' : 'ينتهي ') + end.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn');
                        if (left < 0) txt += (lang() === 'en' ? ' (expired)' : ' (خلص)');
                        else if (left <= 60) txt += (lang() === 'en' ? ' (left ' + left + ' days)' : ' (فاضل ' + left + ' يوم)');
                    } else {
                        txt += ' · ' + years + (lang() === 'en' ? ' year(s)' : ' سنة');
                    }
                }
                if (it.warranty.place) txt += ' · ' + it.warranty.place;
                line.textContent = txt;
                warCard.appendChild(line);
            });
        }
        root.appendChild(warCard);

        var priceCard = h('div', 'card stack');
        priceCard.appendChild(h('h2', '', lang() === 'en' ? 'Price log' : 'سجل الأسعار'));
        var any = false;
        S.items.forEach(function (it) {
            var hist = it.history || [];
            if (!hist.length && !it.pricedAt) return;
            any = true;
            priceCard.appendChild(h('div', 'item-name', it.name + ' — ' + money(it.price) + ' ' + cur()));
            var sub = h('div', 'item-sub');
            sub.textContent = (lang() === 'en' ? 'Price dated ' : 'السعر بتاريخ ') + (it.pricedAt ? formatDeedDate(String(it.pricedAt).slice(0, 10), false) : '—');
            priceCard.appendChild(sub);
            hist.slice().reverse().forEach(function (ev) {
                priceCard.appendChild(h('div', 'kv', money(ev.from) + ' → ' + money(ev.to) + ' · ' + new Date(ev.at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn')));
            });
        });
        if (!any) priceCard.appendChild(h('p', 'muted', lang() === 'en' ? 'No prices recorded yet.' : 'مفيش أسعار متسجلة لسه.'));
        root.appendChild(priceCard);
    };

    routes['deposit'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'Deposit record' : 'سجل العربون'));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Record what you paid as a deposit, and see what comes back if you cancel. The tiers below are the usual market practice, and what counts is what you agreed with the supplier.'
            : 'سجّل العربون اللي دفعته، وشوف بيرجع منه كام لو ألغيت. السلّم اللي تحت هو المتعارف عليه في السوق، والعبرة باللي اتفقت عليه مع المورد.'));
        if (!S.deposit) S.deposit = { amount: 0, date: todayISO(), vendor: '', total: 0 };
        var d = S.deposit;

        var card = h('div', 'card stack');
        var amtInput = textInput(lang() === 'en' ? 'Deposit paid' : 'العربون المدفوع', 'number', '0');
        amtInput.input.value = d.amount || '';
        var totInput = textInput(lang() === 'en' ? 'Total price' : 'السعر الكلي', 'number', '0');
        totInput.input.value = d.total || '';
        var rowA = h('div', 'row');
        rowA.appendChild(amtInput.wrap);
        rowA.appendChild(totInput.wrap);
        card.appendChild(rowA);
        var venInput = textInput(lang() === 'en' ? 'Paid to' : 'دفعته لمين', 'text', '');
        venInput.input.value = d.vendor || '';
        card.appendChild(venInput.wrap);
        var dateInput = textInput(lang() === 'en' ? 'Date paid' : 'تاريخ الدفع', 'date', '');
        dateInput.input.value = d.date || '';
        card.appendChild(dateInput.wrap);
        var saveBtn = h('button', 'btn btn-soft btn-sm', t('save'));
        saveBtn.type = 'button';
        saveBtn.addEventListener('click', function () {
            S.deposit = {
                amount: Number(amtInput.input.value) || 0,
                total: Number(totInput.input.value) || 0,
                vendor: venInput.input.value.trim(),
                date: dateInput.input.value
            };
            save();
            toast(t('saved'));
            render();
        });
        card.appendChild(saveBtn);
        root.appendChild(card);

        var wed = S.profile && S.profile.weddingDate ? new Date(S.profile.weddingDate) : null;
        var daysLeft = wed ? Math.round((wed - new Date()) / 86400000) : null;
        var tiers = [
            { min: 90, pct: 100, ar: 'قبل 90 يوم أو أكتر من الميعاد: يرجع 100%', en: '90 days or more before the date: 100% back' },
            { min: 45, pct: 50, ar: 'من 45 لـ90 يوم: يرجع 50%', en: '45 to 90 days: 50% back' },
            { min: 0, pct: 0, ar: 'أقل من 45 يوم: مفيش استرداد', en: 'Under 45 days: nothing comes back' }
        ];
        var calc = h('div', 'card stack');
        calc.appendChild(h('h2', '', lang() === 'en' ? 'If you cancel today' : 'لو ألغيت النهاردة'));
        if (daysLeft === null) {
            calc.appendChild(h('p', 'muted', lang() === 'en' ? 'Add the wedding date in your profile to see the number.' : 'حدّد تاريخ الجواز في بياناتك عشان نحسب لك الرقم.'));
        } else if (daysLeft < 0) {
            calc.appendChild(h('p', 'muted', lang() === 'en' ? 'The wedding date has passed.' : 'تاريخ الجواز عدّى.'));
        } else {
            var pct = 0;
            for (var i = 0; i < tiers.length; i++) { if (daysLeft >= tiers[i].min) { pct = tiers[i].pct; break; } }
            var back = Math.round((Number(d.amount) || 0) * pct / 100);
            calc.appendChild(h('div', 'kv', (lang() === 'en' ? 'Days left: ' : 'باقي على الجواز: ') + daysLeft));
            calc.appendChild(h('div', 'kv', (lang() === 'en' ? 'Tier now: ' : 'الشريحة النهاردة: ') + pct + '%'));
            calc.appendChild(h('p', 'muted', (lang() === 'en' ? 'Expected back: ' : 'المتوقع يترجع: ') + money(back) + ' ' + cur()));
        }
        tiers.forEach(function (tier) {
            calc.appendChild(h('div', 'kv', '• ' + (lang() === 'en' ? tier.en : tier.ar)));
        });
        root.appendChild(calc);

        var depAmount = Number(d.amount) || 0;
        if (!depAmount) {
            var hintCard = h('div', 'card stack');
            hintCard.appendChild(h('h2', '', lang() === 'en' ? 'Deposit receipt' : 'إيصال العربون'));
            hintCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Write the deposit amount and save, and the receipt is made for you, ready to download as PDF.'
                : 'اكتب مبلغ العربون واحفظ، والإيصال بيتكوّن لوحده وجاهز تنزّله PDF.'));
            root.appendChild(hintCard);
            return;
        }
        if (!d.serial) {
            d.serial = 'LN-DEP-' + todayISO().replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
            S.deposit = d;
            save();
        }

        var receipt = h('div', 'doc');
        receipt.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
        receipt.appendChild(h('div', 'doc-role', roleOf() === 'bride'
            ? (lang() === 'en' ? "Bride's List" : 'قايمة العروسة')
            : (lang() === 'en' ? "Groom's List" : 'قايمة العريس')));
        receipt.appendChild(h('h2', '', lang() === 'en' ? 'Deposit receipt' : 'إيصال عربون'));
        receipt.appendChild(h('div', 'doc-sub', (lang() === 'en' ? 'Receipt no. ' : 'رقم الإيصال: ') + d.serial + ' · '
            + (lang() === 'en' ? 'two copies, one for each side' : 'نسختين، نسخة للمورد ونسخة للي دفع')));

        var rTbl = h('table');
        function rRow(label, val) {
            var tr = h('tr');
            tr.appendChild(h('td', '', label));
            var td = h('td', '', val);
            td.setAttribute('dir', 'auto');
            tr.appendChild(td);
            rTbl.appendChild(tr);
        }
        rRow(lang() === 'en' ? 'Paid to' : 'اتدفع لـ', d.vendor || '—');
        rRow(lang() === 'en' ? 'Amount' : 'المبلغ', money(depAmount) + ' ' + cur());
        rRow(lang() === 'en' ? 'In words' : 'المبلغ بالحروف', numberToWords(depAmount));
        if (Number(d.total) > 0) {
            rRow(lang() === 'en' ? 'Total agreed' : 'السعر الكلي المتفق عليه', money(d.total) + ' ' + cur());
            rRow(lang() === 'en' ? 'Left after the deposit' : 'الباقي بعد العربون', money(Math.max(0, Number(d.total) - depAmount)) + ' ' + cur());
        }
        rRow(lang() === 'en' ? 'Date paid' : 'تاريخ الدفع', formatDeedDate(d.date) || '—');
        if (S.profile && S.profile.weddingDate) {
            rRow(lang() === 'en' ? 'Wedding date' : 'تاريخ الفرح', formatDeedDate(S.profile.weddingDate));
        }
        receipt.appendChild(rTbl);
        receipt.appendChild(h('p', 'muted', lang() === 'en'
            ? 'This receipt confirms the amount above was paid as a deposit on the order the two sides agreed. What comes back if the order is cancelled is whatever the two sides agreed.'
            : 'الإيصال ده بيثبت إن المبلغ اللي فوق اتدفع عربون على الطلب المتفق عليه. واللي يترجع لو الطلب اتلغى هو اللي الطرفين اتفقوا عليه.'));
        receipt.appendChild(h('p', 'muted', lang() === 'en'
            ? 'A private acknowledgement between the two sides, and it can be notarised at the real-estate registry (الشهر العقاري).'
            : 'ده إقرار عرفي بين الطرفين، ويمكن توثيقه في الشهر العقاري.'));
        var rSign = h('div', 'doc-sign');
        rSign.appendChild(h('span', '', (lang() === 'en' ? 'Paid by' : 'توقيع اللي دفع') + ': ____________'));
        rSign.appendChild(h('span', '', (lang() === 'en' ? 'Received by' : 'توقيع المستلم') + ': ____________'));
        receipt.appendChild(rSign);
        root.appendChild(receipt);

        var depBar = h('div', 'doc-bar');
        var depPdf = h('button', 'btn btn-sm', lang() === 'en' ? 'Download receipt PDF' : 'نزّل الإيصال PDF');
        depPdf.type = 'button';
        depPdf.addEventListener('click', function () {
            var depLabel = depPdf.textContent;
            depPdf.disabled = true;
            depPdf.textContent = t('preparing');
            buildDocPdf().then(function (info) {
                depPdf.disabled = false;
                depPdf.textContent = depLabel;
                toast(t('pdfDone').replace('{n}', info.pages));
            }, function () {
                depPdf.disabled = false;
                depPdf.textContent = depLabel;
                toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
            });
        });
        depBar.appendChild(depPdf);
        root.appendChild(depBar);
        document.body.classList.add('has-docbar');
        (function () {
            var bh = Math.ceil(depBar.getBoundingClientRect().height);
            if (bh) document.body.style.setProperty('--docbar-h', bh + 'px');
        })();
    };

    var BUDGET_NAME_PAIRS = [
        ['القاعة والأكل', 'Venue and food'], ['الفستان والبدلة', 'The dress and the suit'],
        ['الشبكة', 'The shabka'], ['الشقة والأثاث', 'Home and furniture'], ['التصوير', 'Photography'],
        ['الدي جي والزفة', 'DJ and zafla'], ['الكوافير والميك أب', 'Hair and make-up'],
        ['الورق والمنقولات والمأذون', 'Papers and the maʾzoon'], ['النقل والانتقالات', 'Transport'],
        ['منوعات', 'Other'], ['بند جديد', 'New line']
    ];
    /* الاسم بيتخزن مرة واحدة وقت الإنشاء، فلازم يترجم وقت العرض عشان مايفضلش إنجليزي جوه واجهة عربي */
    function localizeLineName(name) {
        var txt = String(name || '');
        for (var i = 0; i < BUDGET_NAME_PAIRS.length; i++) {
            if (txt === BUDGET_NAME_PAIRS[i][0] || txt === BUDGET_NAME_PAIRS[i][1]) {
                return lang() === 'en' ? BUDGET_NAME_PAIRS[i][1] : BUDGET_NAME_PAIRS[i][0];
            }
        }
        return txt;
    }

    function budgetDefaults() {
        var en = lang() === 'en';
        return [
            { name: en ? 'Venue and food' : 'القاعة والأكل', share: 30, plan: 0, paid: 0 },
            { name: en ? 'The dress and the suit' : 'الفستان والبدلة', share: 10, plan: 0, paid: 0 },
            { name: en ? 'The shabka' : 'الشبكة', share: 20, plan: 0, paid: 0 },
            { name: en ? 'Home and furniture' : 'الشقة والأثاث', share: 20, plan: 0, paid: 0 },
            { name: en ? 'Photography' : 'التصوير', share: 5, plan: 0, paid: 0 },
            { name: en ? 'DJ and zafla' : 'الدي جي والزفة', share: 4, plan: 0, paid: 0 },
            { name: en ? 'Hair and make-up' : 'الكوافير والميك أب', share: 3, plan: 0, paid: 0 },
            { name: en ? 'Papers and the maʾzoon' : 'الورق والمنقولات والمأذون', share: 2, plan: 0, paid: 0 },
            { name: en ? 'Transport' : 'النقل والانتقالات', share: 2, plan: 0, paid: 0 },
            { name: en ? 'Other' : 'منوعات', share: 4, plan: 0, paid: 0 }
        ];
    }

    routes['budget'] = function (root) {
        var en = lang() === 'en';
        root.appendChild(h('h1', '', en ? 'The budget' : 'الميزانية'));
        root.appendChild(h('p', 'muted', en
            ? 'Split the wedding budget by line, and see for each line what you planned and what you actually paid.'
            : 'قسّم ميزانية الفرح على البنود، وشوف كل بند مخطط له كام ودفعت فيه كام فعلاً.'));
        if (!Array.isArray(S.budgetLines) || !S.budgetLines.length) {
            S.budgetLines = budgetDefaults();
            save();
        }
        var blines = S.budgetLines;

        function sumOf(key) {
            return blines.reduce(function (a, l) { return a + (Number(l[key]) || 0); }, 0);
        }

        var fullBudget = Number(S.budget) || 0;
        var planned = sumOf('plan');
        var spent = sumOf('paid');

        var top = h('div', 'card stack');
        var budInput = textInput(en ? 'Full budget' : 'الميزانية الكاملة', 'number', '0');
        budInput.input.value = fullBudget ? String(fullBudget) : '';
        budInput.input.addEventListener('change', function () {
            S.budget = Number(budInput.input.value) || 0;
            save();
            render();
        });
        top.appendChild(budInput.wrap);
        if (!fullBudget) {
            top.appendChild(h('div', 'tiny', en
                ? 'No budget set yet. Write the full amount and the lines get their share.'
                : 'لسه محددتش ميزانية. اكتب المبلغ الكامل والبنود هتاخد نصيبها.'));
        }

        var nums = h('div', 'row');
        [
            [en ? 'Planned' : 'المخطط', planned],
            [en ? 'Paid' : 'دفعت', spent],
            [en ? 'Left' : 'الفاضل', fullBudget - planned]
        ].forEach(function (pair) {
            var box = h('div', 'money-box');
            box.style.flex = '1 1 0';
            box.appendChild(h('span', '', pair[0]));
            var bb = h('b', '', money(pair[1]) + ' ' + cur());
            bb.setAttribute('dir', 'auto');
            if (pair[1] < 0) bb.style.color = '#c0305f';
            box.appendChild(bb);
            nums.appendChild(box);
        });
        top.appendChild(nums);

        var prog = h('div', 'progress');
        var pfill = h('i');
        pfill.style.width = Math.min(100, fullBudget > 0 ? Math.round(planned / fullBudget * 100) : 0) + '%';
        prog.appendChild(pfill);
        top.appendChild(prog);
        var gapMsg;
        if (planned > fullBudget) {
            gapMsg = en ? 'Your lines are ' + money(planned - fullBudget) + ' ' + cur() + ' over the budget.'
                : 'خططت أكتر من ميزانيتك بـ ' + money(planned - fullBudget) + ' ' + cur() + '.';
        } else if (planned === fullBudget && fullBudget > 0) {
            gapMsg = en ? 'Every pound of the budget is on a line.' : 'كل ميزانيتك موزّعة على البنود.';
        } else {
            gapMsg = en ? money(fullBudget - planned) + ' ' + cur() + ' still not assigned to any line.'
                : 'فاضل ' + money(fullBudget - planned) + ' ' + cur() + ' مش موزّعين على أي بند.';
        }
        top.appendChild(h('div', 'tiny', gapMsg));

        if (fullBudget > 0) {
            var autoBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Fill the lines for me' : 'وزّعها عليّ');
            autoBtn.type = 'button';
            autoBtn.addEventListener('click', function () {
                var shares = blines.reduce(function (a, l) { return a + (Number(l.share) || 0); }, 0) || 1;
                blines.forEach(function (l) {
                    l.plan = Math.round(fullBudget * (Number(l.share) || 0) / shares / 100) * 100;
                });
                save();
                render();
                toast(en ? 'Filled from your budget. Edit whatever you like.' : 'اتوزّعت على الميزانية. عدّل اللي تحبه.');
            });
            top.appendChild(autoBtn);
            top.appendChild(h('div', 'tiny', en
                ? 'The split is a starting guess from what weddings usually cost, and you can change any number.'
                : 'التقسيم ده تقدير مبدئي على حسب اللي الفرح بيتكلفه عادةً، وتقدر تغيّر أي رقم.'));
        }
        root.appendChild(top);

        var listCard = h('div', 'card stack');
        listCard.appendChild(h('h2', '', en ? 'The lines' : 'البنود'));
        blines.forEach(function (line, idx) {
            var blk = h('div', 'stack');
            blk.style.gap = '8px';
            var nameIn = textInput(en ? 'Line' : 'البند', 'text', '');
            nameIn.input.value = localizeLineName(line.name || '');
            nameIn.input.addEventListener('change', function () {
                line.name = nameIn.input.value.trim();
                save();
                render();
            });
            blk.appendChild(nameIn.wrap);

            var rowB = h('div', 'row');
            var planIn = textInput(en ? 'Planned' : 'مخطط', 'number', '0');
            planIn.wrap.style.flex = '1 1 0';
            planIn.wrap.style.minWidth = '0';
            planIn.input.value = Number(line.plan) ? String(line.plan) : '';
            planIn.input.addEventListener('change', function () {
                line.plan = Number(planIn.input.value) || 0;
                save();
                render();
            });
            rowB.appendChild(planIn.wrap);
            var paidIn = textInput(en ? 'Paid' : 'دفعت', 'number', '0');
            paidIn.wrap.style.flex = '1 1 0';
            paidIn.wrap.style.minWidth = '0';
            paidIn.input.value = Number(line.paid) ? String(line.paid) : '';
            paidIn.input.addEventListener('change', function () {
                line.paid = Number(paidIn.input.value) || 0;
                save();
                render();
            });
            rowB.appendChild(paidIn.wrap);
            blk.appendChild(rowB);

            var lp = Number(line.plan) || 0, lpd = Number(line.paid) || 0;
            if (lp > 0) {
                var lprog = h('div', 'progress');
                var lfill = h('i');
                lfill.style.width = Math.min(100, Math.round(lpd / lp * 100)) + '%';
                lprog.appendChild(lfill);
                blk.appendChild(lprog);
                blk.appendChild(h('div', 'tiny', lpd > lp
                    ? (en ? 'Over the line by ' + money(lpd - lp) + ' ' + cur() : 'زودت عن مخطط البند بـ ' + money(lpd - lp) + ' ' + cur())
                    : (en ? money(lp - lpd) + ' ' + cur() + ' still to pay on this line' : 'فاضل ' + money(lp - lpd) + ' ' + cur() + ' في البند ده')));
            }

            var delBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Delete this line' : 'امسح البند');
            delBtn.type = 'button';
            delBtn.addEventListener('click', function () {
                S.budgetLines.splice(idx, 1);
                save();
                render();
            });
            blk.appendChild(delBtn);
            listCard.appendChild(blk);
        });

        var addLine = h('button', 'btn btn-soft btn-sm', en ? '+ New line' : '+ بند جديد');
        addLine.type = 'button';
        addLine.addEventListener('click', function () {
            S.budgetLines.push({ name: en ? 'New line' : 'بند جديد', share: 0, plan: 0, paid: 0 });
            save();
            render();
        });
        listCard.appendChild(addLine);
        root.appendChild(listCard);

        var tot = totals();
        var cross = h('div', 'card stack');
        cross.appendChild(h('h2', '', en ? 'Cross-check with the list' : 'مطابقة مع القايمة'));
        [['total', en ? 'List total' : 'إجمالي القايمة'], ['paid', en ? 'Paid on the list' : 'اللي اتدفع في القايمة']].forEach(function (pair) {
            var kv = h('div', 'kv');
            kv.appendChild(h('span', '', pair[1]));
            var b = h('b', '', money(tot[pair[0]]) + ' ' + cur());
            b.setAttribute('dir', 'auto');
            kv.appendChild(b);
            cross.appendChild(kv);
        });
        cross.appendChild(h('p', 'muted', en
            ? 'The lines above are their own numbers. These two come from your list, so you can see the gap.'
            : 'البنود اللي فوق أرقامها لوحدها. السطرين دول من القايمة نفسها عشان تشوف الفرق بينهم.'));
        root.appendChild(cross);
    };

    routes['partner'] = function (root) {
        var en = lang() === 'en';
        var p = S.profile || {};
        var chosen = !!(p.partnerName || (p.partnerFrom && p.partnerFrom.code));
        root.appendChild(h('h1', '', en ? 'Add a partner' : 'اضافه شريك'));

        /* لحد ما هو يختار: مفيش كود ولا ربط ولا أي بيانات شريك معروضة */
        if (!chosen) {
            var pick = h('div', 'card stack');
            pick.appendChild(h('p', 'muted', en
                ? 'One list for the two of you. Choose how you want to start, and nothing is shared until you do.'
                : 'قايمة واحدة لك انت وشريكك. اختار تبدأ إزاي، ومفيش أي حاجة بتتشارك قبل ما تختار.'));
            var row = h('div', 'row row-wrap');
            var b1 = h('button', 'btn btn-sm', en ? 'I add my partner' : 'أضيف شريكي');
            b1.type = 'button';
            b1.addEventListener('click', function () { openPartnerSheet(); });
            row.appendChild(b1);
            var b2 = h('button', 'btn btn-soft btn-sm', en ? 'I have an invite code' : 'عندي كود دعوة');
            b2.type = 'button';
            b2.addEventListener('click', function () { openAcceptInvite(); });
            row.appendChild(b2);
            pick.appendChild(row);
            pick.appendChild(h('p', 'tiny', en
                ? 'The invite code and the link appear only after you choose one of these.'
                : 'كود الدعوة واللينك بيظهروا بس بعد ما تختار واحد من الاتنين.'));
            root.appendChild(pick);
            return;
        }
        root.appendChild(h('p', 'muted', en
            ? 'Your partner is set. Send them the code below, or open it yourself if you have theirs.'
            : 'شريكك متسجل. ابعتله الكود اللي تحت، أو اكتب كوده انت لو هو اللي بعتهولك.'));
        root.appendChild(buildPartnerCard());
    };

    routes['settings'] = function (root) {
        var p = S.profile;
        root.appendChild(h('h1', '', t('settingsTitle')));

        var accCard = h('div', 'card stack');
        accCard.appendChild(h('h2', '', t('account')));
        var session = getSession();
        if (session && session.email) {
            accCard.appendChild(h('div', 'kv', session.email));
            accCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Signed in on this account. To sign out, open the menu and press “Sign out”.'
                : 'إنت داخل بحسابك. عشان تخرج افتح القائمة واضغط «خروج من الحساب».'));
        } else {
            accCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'You are not signed in on this phone. Sign in with your email and the 6-digit code we send you.'
                : 'إنت مش داخل بحساب على التليفون ده. الدخول بإيميلك وكود 6 أرقام بنبعتهولك.'));
            var gateBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Sign in with my email' : 'ادخل بإيميلي');
            gateBtn.type = 'button';
            gateBtn.addEventListener('click', function () { try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} render(); });
            accCard.appendChild(gateBtn);
        }
        root.appendChild(accCard);

        /* نوع الحساب: عريس / عروسة / تاجر — من غير ما يحتاج يعيد التسجيل */
        var roleCard = h('div', 'card stack');
        roleCard.appendChild(h('h2', '', t('accountTypeTitle')));
        roleCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Switch any time. A merchant account gets its own shop and products.'
            : 'تقدر تغيّره وقت ما تحب. حساب التاجر ليه متجره ومنتجاته.'));
        var roleRow = h('div', 'row row-wrap');
        [['groom', lang() === 'en' ? 'Groom' : 'عريس'], ['bride', lang() === 'en' ? 'Bride' : 'عروسة'], ['merchant', lang() === 'en' ? 'Merchant' : 'تاجر']].forEach(function (pair) {
            var isOn = roleOf() === pair[0];
            var rb = h('button', 'btn btn-sm' + (isOn ? '' : ' btn-soft'), pair[1]);
            rb.type = 'button';
            rb.addEventListener('click', function () {
                if (roleOf() === pair[0]) return;
                setRole(pair[0]);
                save();
                toast(lang() === 'en' ? 'Account type changed' : 'نوع الحساب اتغيّر');
                location.hash = '#/';
                render();
            });
            roleRow.appendChild(rb);
        });
        roleCard.appendChild(roleRow);
        root.appendChild(roleCard);

        var who = h('div', 'card stack');
        var top = h('div', 'row');
        top.appendChild(h('div', 'avatar', (p.name || 'ل').charAt(0)));
        var info = h('div');
        info.appendChild(h('div', 'hero-name', p.name));
        info.appendChild(h('div', 'hero-meta', p.phone || ''));
        top.appendChild(info);
        who.appendChild(top);
        var editBtn = h('button', 'btn btn-soft btn-sm', t('edit'));
        editBtn.type = 'button';
        editBtn.addEventListener('click', function () { openProfile(); });
        who.appendChild(editBtn);
        root.appendChild(who);


        var themeCard = h('div', 'card stack');
        themeCard.appendChild(h('h2', '', lang() === 'en' ? 'Look and language' : 'الشكل واللغة'));
        var sw = h('div', 'swatches');
        var themeOpts = [
            { id: 'dark', label: t('themeDark'), colors: ['#04060f', '#38e1ff'] },
            { id: 'bride', label: t('themeBride'), colors: ['#ff8fb8', '#ff5c8a'] },
            { id: 'groom', label: t('themeGroom'), colors: ['#0a0a0a', '#ffd60a'] },
            { id: 'light', label: t('themeLight'), colors: ['#f4f6fb', '#1f7bff'] }
        ];
        if (roleOf() === 'merchant') {
            themeOpts = [
                { id: 'merchant', label: lang() === 'en' ? 'Neutral' : 'محايد', colors: ['#0f1115', '#4f8cff'] },
                { id: 'light', label: t('themeLight'), colors: ['#f4f6fb', '#1f7bff'] }
            ];
        }
        themeOpts.forEach(function (th) {
            var cell = h('div', 'swatch-cell');
            var b = h('button', 'swatch' + (S.settings.theme === th.id ? ' is-on' : ''));
            b.type = 'button';
            b.title = th.label;
            b.setAttribute('aria-label', th.label);
            b.style.background = 'linear-gradient(135deg, ' + th.colors[0] + ' 50%, ' + th.colors[1] + ' 50%)';
            b.addEventListener('click', function () {
                S.settings.theme = th.id;
                save();
                render();
                toast(th.label);
            });
            cell.appendChild(b);
            cell.appendChild(h('span', 'tiny', th.label));
            sw.appendChild(cell);
        });
        themeCard.appendChild(sw);
        themeCard.appendChild(h('div', 'label', t('language')));
        var lseg = h('div', 'seg');
        [['ar', 'العربية'], ['en', 'English']].forEach(function (pair) {
            var b = h('button', S.settings.lang === pair[0] ? 'is-on' : '', pair[1]);
            b.type = 'button';
            b.addEventListener('click', function () {
                S.settings.lang = pair[0];
                save();
                render();
            });
            lseg.appendChild(b);
        });
        themeCard.appendChild(lseg);
        root.appendChild(themeCard);




        // الشريك موجود في الشريط الجانبي، مش محتاج كارت تاني هنا


        if (getSession() && isAdminEmail()) {
            var adm = h('div', 'card stack');
            (function () {
                adm.appendChild(h('h2', '', t('admin')));
                adm.appendChild(h('p', 'muted', lang() === 'en' ? 'Owner panel address: /#/admin' : 'لينك لوحة صاحب التطبيق: /#/admin'));
                var admBtn = h('button', 'btn btn-soft', t('admin'));
                admBtn.type = 'button';
                admBtn.addEventListener('click', function () { go('#/admin'); });
                adm.appendChild(admBtn);
                root.appendChild(adm);
            })();
        }

        if (p.accountType === 'merchant') {
            var shopCard = h('div', 'card stack');
            shopCard.appendChild(h('h2', '', lang() === 'en' ? 'My shop' : 'متجري'));
            shopCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Add your shop details and products; customers see published shops.'
                : 'ضيف بيانات متجرك ومنتجاتك، والعملاء بيشوفوا المتاجر المنشورة.'));
            var shopBtn = h('button', 'btn btn-soft', lang() === 'en' ? 'Open my shop' : 'افتح متجري');
            shopBtn.type = 'button';
            shopBtn.addEventListener('click', function () { go('#/market'); });
            shopCard.appendChild(shopBtn);
            root.appendChild(shopCard);
        }


        var installCard = h('div', 'card stack');
        installCard.style.display = isStandalone() ? 'none' : '';
        installCard.appendChild(h('h2', '', lang() === 'en' ? 'Install the app' : 'ثبّت التطبيق'));
        installCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Install Lina on your home screen so it opens like a normal app.'
            : 'ثبّت Lina على شاشتك عشان تفتح زي أي تطبيق تاني.'));
        var installBtn = h('button', 'btn btn-soft', lang() === 'en' ? 'Install Lina' : 'ثبّت Lina');
        installBtn.type = 'button';
        installBtn.addEventListener('click', function () { doInstall(); });
        installCard.appendChild(installBtn);
        root.appendChild(installCard);

        var backupCard = h('div', 'card stack');
        backupCard.appendChild(h('h2', '', t('backup')));
        var exp = h('button', 'btn btn-soft btn-sm', t('exportData'));
        exp.type = 'button';
        exp.addEventListener('click', function () {
            var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
            var a = h('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'lina-backup-' + new Date().toISOString().slice(0, 10) + '.json';
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
        });
        backupCard.appendChild(exp);
        var pick = h('input');
        pick.type = 'file';
        pick.accept = '.json,application/json';
        pick.style.display = 'none';
        var impBtn = h('button', 'btn btn-ghost btn-sm', t('importData'));
        impBtn.type = 'button';
        impBtn.addEventListener('click', function () { pick.click(); });
        pick.addEventListener('change', function () {
            var f = pick.files && pick.files[0];
            if (!f) return;
            var reader = new FileReader();
            reader.onload = function () {
                var data = null;
                try { data = JSON.parse(String(reader.result)); } catch (e) { data = null; }
                if (!data || !Array.isArray(data.items)) { toast('الملف ده مش نسخة احتياطية من لينا.'); pick.value = ''; return; }
                var n = data.items.length;
                if (!confirm('النسخة دي هتستبدل اللي عندك دلوقتي (' + n + ' بند). نكمّل؟')) { pick.value = ''; return; }
                S = data;
                if (!S.settings || typeof S.settings !== 'object') S.settings = {};
                if (!Array.isArray(S.items)) S.items = [];
                save();
                applyTheme();
                toast('اتسترجعت النسخة: ' + n + ' بند');
                go('#/');
                render();
            };
            reader.onerror = function () { toast('مش قادر أقرا الملف ده.'); };
            reader.readAsText(f);
        });
        backupCard.appendChild(impBtn);
        backupCard.appendChild(pick);
        backupCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Restoring replaces the list you have now with the copy inside the file. Take a backup first if you are not sure.'
            : 'الاسترجاع بيستبدل القايمة اللي عندك بالنسخة اللي في الملف. خد نسخة قبل ما تسترجع لو مش متأكد.'));
        root.appendChild(backupCard);

    };

    function whatsappLink(p) {
        var digits = String(p.partnerPhone || '').replace(/[^0-9]/g, '');
        if (digits.indexOf('00') === 0) digits = digits.slice(2);
        if (digits.indexOf('0') === 0) digits = '2' + digits;
        var text = lang() === 'en'
            ? 'Hi ' + p.partnerName + ', your Lina invite code is ' + p.inviteCode + '. Open the app and enter it.'
            : 'أهلاً ' + p.partnerName + '، ده كود الدعوة بتاعك على Lina: ' + p.inviteCode + ' — افتح التطبيق وادخل الكود.';
        return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text);
    }

    function openPartnerSheet() {
        openSheet(t('addPartner'), function (sheet, close) {
            sheet.appendChild(h('p', 'muted', lang() === 'en' ? 'Write your partner name and number, we will make an invite code.' : 'اكتب اسم شريكك ورقمه، وهنعملك كود دعوة.'));
            var nameInput = textInput(t('partnerName'), 'text', '');
            var phoneInput = textInput(t('phone'), 'tel', '01xxxxxxxxx');
            nameInput.input.value = (S.profile && S.profile.partnerName) || '';
            phoneInput.input.value = (S.profile && S.profile.partnerPhone) || '';
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(phoneInput.wrap);
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var btn = h('button', 'btn btn-wide', t('addPartner'));
            btn.type = 'button';
            btn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '');
                if (name.length < 2) { err.textContent = t('required'); return; }
                if (!/^[0-9]{8,15}$/.test(phone.replace(/^\+/, ''))) { err.textContent = t('phoneBad'); return; }
                S.profile.partnerName = name;
                S.profile.partnerPhone = phone;
                S.profile.inviteCode = makeCode();
                save();
                createInvite(S.profile.inviteCode, name, phone).catch(function () {});
                linkCreate(S.profile.inviteCode, (S.profile && S.profile.name) || '').then(function (row) {
                    if (row) syncStart();
                });
                close();
                toast(t('partnerPending'));
                render();
            });
            sheet.appendChild(btn);
            if (S.profile && (S.profile.partnerName || S.profile.partnerFrom || S.profile.partnerLinkedWith)) {
                var unlinkInSheet = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Unlink' : 'فك الربط');
                unlinkInSheet.type = 'button';
                unlinkInSheet.style.color = '#c0305f';
                unlinkInSheet.style.marginTop = '8px';
                unlinkInSheet.addEventListener('click', function () {
                    if (!confirm(t('unlinkAsk'))) return;
                    linkUnlink().then(function (res) {
                        if (!res || !res.ok) {
                            toast(lang() === 'en' ? 'Could not unlink now. Try again.' : 'مش قادرين نفك الربط دلوقتي. جرّب تاني.');
                            return;
                        }
                        S.profile.partnerName = '';
                        S.profile.partnerPhone = '';
                        S.profile.inviteCode = '';
                        S.profile.partnerFrom = null;
                        S.profile.partnerLinkedWith = '';
                        save();
                        close();
                        toast(lang() === 'en' ? 'Unlinked' : 'اتفك الربط');
                        render();
                    });
                });
                sheet.appendChild(unlinkInSheet);
            }
        });
    }


    function openAcceptInvite() {
        openSheet(lang() === 'en' ? 'I have an invite code' : 'عندي كود دعوة', function (sheet, close) {
            sheet.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Write the code your partner sent you.'
                : 'اكتب الكود اللي وصلك من شريكك.'));
            var input = textInput(t('inviteCode'), 'text', 'ABCD1234');
            input.input.style.direction = 'ltr';
            sheet.appendChild(input.wrap);
            var out = h('p', 'muted', '');
            sheet.appendChild(out);
            var btn = h('button', 'btn btn-wide', lang() === 'en' ? 'Check the code' : 'راجع الكود');
            btn.type = 'button';
            btn.addEventListener('click', function () {
                var code = input.input.value.trim().toUpperCase();
                if (code.length < 6) { out.textContent = lang() === 'en' ? 'Code is too short.' : 'الكود قصير.'; return; }
                if (S.profile && S.profile.inviteCode && code === String(S.profile.inviteCode).toUpperCase()) {
                    out.textContent = lang() === 'en' ? 'This is your own code. Send it to your partner.' : 'ده كودك أنت. ابعته لشريكك هو اللي يدخله.';
                    return;
                }
                out.textContent = lang() === 'en' ? 'Checking…' : 'بنجهّز…';
                linkJoin(code, (S.profile && S.profile.name) || '').then(function (res) {
                    if (!res || !res.ok) {
                        var why = (res && res.error) || 'network';
                        out.textContent = why === 'own-code'
                            ? (lang() === 'en' ? 'This is your own code. Send it to your partner.' : 'ده كودك أنت. ابعته لشريكك هو اللي يدخله.')
                            : why === 'taken'
                                ? (lang() === 'en' ? 'This code was used already.' : 'الكود ده اتستخدم قبل كده.')
                                : why === 'not-found'
                                    ? (lang() === 'en' ? 'Code not found.' : 'الكود مش موجود.')
                                    : (lang() === 'en' ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر.');
                        return;
                    }
                    S.profile.partnerFrom = { code: code, ownerName: res.owner_name || '' };
                    save();
                    out.textContent = (lang() === 'en' ? 'Linked with ' : 'اتربطت مع ') + (res.owner_name || '') + '.';
                    LINK.id = res.link_id || LINK.id;
                    setTimeout(function () { close(); syncStart(); syncPull(); render(); }, 900);
                });
            });
            sheet.appendChild(btn);
        });
    }

    function makeCode() {
        var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var out = '';
        for (var i = 0; i < 8; i++) out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        return out;
    }

    /* ---------------- supabase ---------------- */

    function getSession() {
        try {
            var raw = localStorage.getItem(TOKEN_KEY);
            if (!raw) return null;
            var v = JSON.parse(raw);
            var token = v.access_token || (v.currentSession && v.currentSession.access_token);
            var user = v.user || (v.currentSession && v.currentSession.user);
            if (!token || !user) return null;
            return { token: token, userId: user.id, email: user.email, expiresAt: v.expires_at };
        } catch (e) { return null; }
    }

    function refreshSession() {
        var raw = null;
        try { raw = localStorage.getItem(TOKEN_KEY); } catch (e) { return; }
        if (!raw) return;
        var v = null;
        try { v = JSON.parse(raw); } catch (e) { return; }
        var refresh = v.refresh_token || (v.currentSession && v.currentSession.refresh_token);
        var expiresAt = Number(v.expires_at || 0) * 1000;
        if (!refresh) return;
        if (expiresAt && expiresAt - Date.now() > 5 * 60 * 1000) return;
        fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: refresh })
        }).then(function (r) { return r.json(); }).then(function (data) {
            if (data && data.access_token) {
                storeSession(data);
                hydrateAccountProfile();
            } else if (data && (data.error || data.error_code || data.msg)) {
                // التوكن انتهى وملوش تجديد: بنسجّل خروج بدل ما التطبيق يفضل معلّق
                try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
                reloadState();
            }
        }).catch(function () {});
    }

    function storeSession(data) {
        try {
            localStorage.setItem(TOKEN_KEY, JSON.stringify({
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                expires_at: data.expires_at,
                user: data.user
            }));
        } catch (e) { /* ignore */ }
    }

    function authHeaders() {
        var s = getSession();
        if (!s || !s.token) return null;
        return { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + s.token, 'Content-Type': 'application/json' };
    }

    /* الاسم والرقم والمحافظة والتاريخ بيتحفظوا في الحساب نفسه، مش على الجهاز بس */
    function profileMeta() {
        var p = S.profile || {};
        return {
            name: p.name || '', phone: p.phone || '', city: p.city || '',
            accountType: p.accountType || '', weddingDate: p.weddingDate || '',
            partnerName: p.partnerName || '', idNumber: p.idNumber || ''
        };
    }

    var syncTimer = null;
    function syncProfile() {
        var headers = authHeaders();
        if (!headers || !S.profile || !S.profile.name) return;
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(function () {
            fetch(SUPABASE_URL + '/auth/v1/user', {
                method: 'PUT',
                headers: headers,
                body: JSON.stringify({ data: { lina_profile: profileMeta() } })
            }).catch(function () {});
        }, 1200);
    }

    /* لو الجهاز جديد أو الكاش اتمسح: بنجيب بيانات الحساب بدل ما نسأل تاني */
    function hydrateAccountProfile() {
        var headers = authHeaders();
        if (!headers) return;
        if (S.profile && S.profile.name) { syncProfile(); return; }
        fetch(SUPABASE_URL + '/auth/v1/user', { headers: headers })
            .then(function (r) { return r.json(); })
            .then(function (u) {
                var m = u && u.user_metadata && u.user_metadata.lina_profile;
                if (!m || !m.name) return;
                if (S.profile && S.profile.name) return;
                S.profile = {
                    name: m.name,
                    phone: m.phone || '',
                    city: m.city || '',
                    accountType: m.accountType || 'groom',
                    partnerName: m.partnerName || '',
                    weddingDate: m.weddingDate || '',
                    idNumber: m.idNumber || ''
                };
                S.settings.roleChosen = true;
                save();
                applyTheme();
                render();
            }).catch(function () {});
    }

    function signOut() {
        try {
            if (S && S.settings) {
                S.settings.theme = '';
                S.settings.pendingRole = '';
                S.settings.roleChosen = false;
                save();
            }
        } catch (e) { /* ignore */ }
        var s0 = getSession();
        if (s0 && s0.userId) clearCodeOk(s0.userId);
        try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
        toast(t('saved'));
        reloadState();
    }

    function arabicAuthError(data) {
        var raw = (data && (data.error_description || data.msg || data.message)) || '';
        var low = String(raw).toLowerCase();
        if (low.indexOf('rate limit') >= 0 || low.indexOf('too many') >= 0) return 'حاولنا كتير في وقت قصير. استنى دقيقة وجرب تاني.';
        if (low.indexOf('invalid login') >= 0 || low.indexOf('invalid_credentials') >= 0) {
            return 'الكود مش مظبوط. راجع الأرقام اللي في الرسالة، أو ابعت كود جديد.';
        }
        if (low.indexOf('already registered') >= 0 || low.indexOf('already exists') >= 0) {
            return 'الإيميل ده عليه حساب بالفعل، وده عادي: اكتبه واضغط «ابعتلي الكود» وهتفتح قايمتك.';
        }
        if (low.indexOf('email not confirmed') >= 0) return 'الحساب متسجل بس لسه محتاج تأكيد: افتح رسالة التأكيد اللي على إيميلك ودوس على اللينك، وبعدين ادخل تاني. لو مفيش رسالة، بص في الـSpam.';
        if (low.indexOf('token has expired') >= 0 || low.indexOf('otp_expired') >= 0 || low.indexOf('expired') >= 0) return 'الكود انتهى. ابعت كود جديد.';
        if (low.indexOf('invalid') >= 0 && low.indexOf('token') >= 0) return 'الكود غلط. راجع الأرقام اللي في الرسالة.';
        if (low.indexOf('email') >= 0) return 'راجع الإيميل اللي كتبته.';
        return 'مش عارفين نكمل دلوقتي. جرّب تاني بعد شوية.';
    }

    function authRequest(path, body) {
        return fetch(SUPABASE_URL + '/auth/v1/' + path, {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json(); });
    }

    function isAdminEmail() {
        var s = getSession();
        return !!(s && s.email && s.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
    }

    function checkAdmin() {
        var session = getSession();
        if (!session) return Promise.resolve(false);
        if (isAdminEmail()) return Promise.resolve(true);
        return sbFetch('rpc/lina_is_admin', { method: 'POST', body: {} })
            .then(function (res) { return res.ok && res.data === true; })
            .catch(function () { return false; });
    }

    function createInvite(code, name, phone) {
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_create_invite', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                p_code: code,
                p_partner_name: name,
                p_partner_phone: phone,
                p_owner_name: (S.profile && S.profile.name) || ''
            })
        });
    }

    /* ---------------- لينك المشاركة (قراءة فقط) ---------------- */

    function shareToken() {
        try { return (S.settings && S.settings.shareToken) || ''; } catch (e) { return ''; }
    }

    function shareLink(tok) {
        return location.origin + location.pathname + '?s=' + encodeURIComponent(tok);
    }

    /* اللي بيترفع على السيرفر: القايمة بس. مفيش فواتير ولا أرقام ولا صور بطايق. */
    function sharePayload() {
        var tot = totals();
        var p = S.profile || {};
        return {
            v: 1,
            lang: lang(),
            name: p.name || '',
            role: roleOf(),
            budget: Number(S.budget) || 0,
            total: tot.total,
            paid: tot.paid,
            left: tot.left,
            updated: new Date().toISOString(),
            cats: CATS.map(function (c) { return { id: c.id, ar: c.ar, en: c.en }; }),
            items: (S.items || []).map(function (it) {
                return {
                    n: it.name || '',
                    c: it.cat || 'other',
                    q: Number(it.qty) || 1,
                    p: Number(it.price) || 0,
                    d: !!it.done
                };
            })
        };
    }

    /* ---------------- القايمة المشتركة بين الحسابين ----------------
       البنود بتتخزن في جدول واحد للطرفين، وأي تغيير سعر بيتسجل باسم اللي غيّره.
       مفيش أي حاجة بتحصل غير لما الحسابين يبقوا مربوطين فعلاً (link). */
    var LINK = { id: null, busy: false, ws: null, timer: null, hb: null, checked: false };

    /* بنفضّي بيانات الشريك المحفوظة محليًا لما السيرفر يقول مفيش ربط خلاص */
    function clearPartnerLocal() {
        if (!S || !S.profile) return false;
        var wasLinked = !!(S.profile.partnerLinkedWith || S.profile.partnerFrom);
        if (!wasLinked) return false;
        S.profile.partnerLinkedWith = '';
        S.profile.partnerName = '';
        S.profile.partnerPhone = '';
        S.profile.inviteCode = '';
        S.profile.partnerFrom = null;
        try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) {}
        render();
        return true;
    }

    function linkHeaders() {
        var sess = getSession();
        if (!sess || !sess.token) return null;
        return {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + sess.token,
            'Content-Type': 'application/json'
        };
    }

    function syncLinkId() {
        if (LINK.id) return Promise.resolve(LINK.id);
        var headers = linkHeaders();
        if (!headers) return Promise.resolve(null);
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_my_link', {
            method: 'POST', headers: headers, body: '{}'
        }).then(function (r) {
            if (!r.ok) return null;
            /* السيرفر رد: يعني إحنا عارفين دلوقتي إذا كان فيه ربط أو لأ */
            LINK.checked = true;
            return r.text().then(function (t) {
                var v = null;
                try { v = t ? JSON.parse(t) : null; } catch (e) { v = null; }
                var id = typeof v === 'string' ? v : (Array.isArray(v) ? v[0] : v);
                LINK.id = (typeof id === 'string' && id) ? id : null;
                return LINK.id;
            });
        }).catch(function () { return null; });
    }

    function syncPull() {
        var headers = linkHeaders();
        if (!headers || !LINK.id || LINK.busy) return Promise.resolve(false);
        LINK.busy = true;
        return fetch(SUPABASE_URL + '/rest/v1/lina_items?link_id=eq.' + LINK.id + '&select=id,payload,deleted,updated_at', {
            headers: headers
        }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
            if (!Array.isArray(rows) || !rows.length) { LINK.busy = false; return false; }
            var changed = false;
            rows.forEach(function (row) {
                var idx = -1;
                for (var i = 0; i < S.items.length; i++) if (S.items[i].id === row.id) { idx = i; break; }
                if (row.deleted) {
                    if (idx >= 0) { S.items.splice(idx, 1); changed = true; }
                    return;
                }
                var remote = row.payload || {};
                if (idx < 0) { S.items.push(remote); changed = true; return; }
                var localAt = S.items[idx].syncedAt || 0;
                /* وقت السيرفر هو الأساس، ووقت الدفع من الطرف التاني احتياطي */
                var remoteAt = Math.max(Date.parse(row.updated_at) || 0, Number(remote.syncedAt) || 0);
                if (remoteAt > localAt) { S.items[idx] = remote; changed = true; }
            });
            LINK.busy = false;
            if (changed) {
                try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
                render();
            }
            return changed;
        }).catch(function () { LINK.busy = false; return false; });
    }

    function syncPushItem(item) {
        var headers = linkHeaders();
        if (!headers || !LINK.id || !item || !item.id) return Promise.resolve(false);
        var payload = JSON.parse(JSON.stringify(item));
        payload.syncedAt = Date.now();
        item.syncedAt = payload.syncedAt;
        return fetch(SUPABASE_URL + '/rest/v1/lina_items', {
            method: 'POST',
            headers: Object.assign({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }, headers),
            body: JSON.stringify([{
                id: item.id, link_id: LINK.id, payload: payload,
                deleted: false, updated_at: new Date().toISOString(),
                updated_by: (getSession() || {}).userId || null
            }])
        }).catch(function () { return null; });
    }

    function syncDeleteItem(itemId) {
        var headers = linkHeaders();
        if (!headers || !LINK.id || !itemId) return Promise.resolve(false);
        return fetch(SUPABASE_URL + '/rest/v1/lina_items?id=eq.' + encodeURIComponent(itemId) + '&link_id=eq.' + LINK.id, {
            method: 'PATCH',
            headers: Object.assign({ 'Prefer': 'return=minimal' }, headers),
            body: JSON.stringify({ deleted: true, updated_by: (getSession() || {}).userId || null, updated_at: new Date().toISOString() })
        }).catch(function () { return null; });
    }

    /* تسجيل تغيير السعر: مين غيّره ومن كام لكام */
    function syncLogPrice(item, from, to) {
        var headers = linkHeaders();
        if (!headers || !LINK.id || !item) return Promise.resolve(false);
        var who = (S.profile && S.profile.name) || '';
        return fetch(SUPABASE_URL + '/rest/v1/lina_price_changes', {
            method: 'POST',
            headers: Object.assign({ 'Prefer': 'return=minimal' }, headers),
            body: JSON.stringify([{
                link_id: LINK.id, item_id: item.id, item_name: item.name || '',
                from_price: Number(from) || 0, to_price: Number(to) || 0,
                changed_by: (getSession() || {}).userId || null, changed_by_name: who
            }])
        }).catch(function () { return null; });
    }

    /* الاتصال المباشر: أي تعديل عند الطرف التاني يظهر على طول.
       ولو الاتصال قطع، السحب الدوري والرجوع للصفحة بيمسكوا الفرق. */
    function syncSubscribe() {
        if (!LINK.id || LINK.ws) return;
        try {
            var host = SUPABASE_URL.replace(/^https?:\/\//, '');
            var url = 'wss://' + host + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SUPABASE_KEY) + '&vsn=1.0.0';
            var ws = new WebSocket(url);
            LINK.ws = ws;
            var sess = getSession() || {};
            ws.onopen = function () {
                try {
                    ws.send(JSON.stringify({
                        topic: 'realtime:lina-items-' + LINK.id,
                        event: 'phx_join',
                        payload: {
                            access_token: sess.token || '',
                            config: {
                                postgres_changes: [
                                    { event: '*', schema: 'public', table: 'lina_items', filter: 'link_id=eq.' + LINK.id }
                                ]
                            }
                        },
                        ref: '1'
                    }));
                    LINK.hb = setInterval(function () {
                        try { ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: 'hb' })); } catch (e) {}
                    }, 25000);
                } catch (e) {}
            };
            ws.onmessage = function (ev) {
                var msg = null;
                try { msg = JSON.parse(ev.data); } catch (e) { return; }
                var p = msg && msg.payload;
                if (p && (p.record || p.eventType || msg.event === 'postgres_changes')) syncPull();
            };
            ws.onclose = function () { cleanup(); };
            ws.onerror = function () { cleanup(); };
            function cleanup() {
                if (LINK.hb) { clearInterval(LINK.hb); LINK.hb = null; }
                LINK.ws = null;
            }
        } catch (e) { LINK.ws = null; }
    }

    /* إنشاء صف الربط: صاحب الكود بيكتبه، والشريك بيدخله بعد كده */
    function linkCreate(code, name) {
        var headers = linkHeaders();
        var sess = getSession();
        if (!headers || !sess) return Promise.resolve(null);
        return fetch(SUPABASE_URL + '/rest/v1/lina_links', {
            method: 'POST',
            headers: Object.assign({ 'Prefer': 'return=representation' }, headers),
            body: JSON.stringify([{ owner_id: sess.userId, code: String(code).toUpperCase(), owner_name: name || '' }])
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
            var row = Array.isArray(rows) ? rows[0] : rows;
            if (row && row.id) { LINK.id = row.id; return row; }
            return null;
        }).catch(function () { return null; });
    }

    /* الشريك بيدخل الكود، والدالة على السيرفر بتربط الحسابين */
    function linkJoin(code, name) {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve({ ok: false, error: 'no-session' });
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_join_with_code', {
            method: 'POST', headers: headers,
            body: JSON.stringify({ p_code: String(code).toUpperCase(), p_name: name || '' })
        }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: 'network' }; });
    }

    /* تحديث حالة الربط في بيانات الحساب: مين بقى مربوط ومين لسه */
    /* فك الربط: بيتمسح من السيرفر، والطرف التاني بيحس بيه في المزامنة اللي بعدها */
    function linkUnlink() {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve({ ok: false });
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_unlink', {
            method: 'POST', headers: headers, body: '{}'
        }).then(function (r) { return r.ok ? r.json() : { ok: false }; }).catch(function () { return { ok: false }; });
    }

    function syncLinkInfo() {
        var headers = linkHeaders();
        if (!headers || !LINK.id) return Promise.resolve(false);
        return fetch(SUPABASE_URL + '/rest/v1/lina_links?id=eq.' + LINK.id + '&select=owner_id,owner_name,partner_id,partner_name,linked_at', {
            headers: headers
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
            var row = rows && rows[0];
            if (!row) {
                /* الربط اتشال من الطرف التاني: بنفضّي بيانات الشريك هنا كمان */
                LINK.id = '';
                clearPartnerLocal();
                return false;
            }
            var sess = getSession() || {};
            var iAmOwner = row.owner_id === sess.userId;
            var otherName = iAmOwner ? row.partner_name : row.owner_name;
            var linked = !!(row.partner_id && row.linked_at);
            var changed = false;
            if (linked && otherName && S.profile.partnerLinkedWith !== otherName) {
                S.profile.partnerLinkedWith = otherName;
                changed = true;
            }
            if (!linked) {
                if (S.profile.partnerLinkedWith) { S.profile.partnerLinkedWith = ''; changed = true; }
                if (S.profile.partnerFrom && !S.profile.partnerName) { S.profile.partnerFrom = null; changed = true; }
            }
            if (changed) {
                try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) {}
                render();
            }
            return linked;
        }).catch(function () { return false; });
    }

    function syncStart() {
        if (!getSession()) return;
        syncLinkId().then(function (id) {
            if (!id) { if (LINK.checked) { try { clearPartnerLocal(); } catch (e) {} } return; }
            syncLinkInfo();
            syncPull();
            syncSubscribe();
            if (!LINK.timer) {
                LINK.timer = setInterval(function () {
                    if (document.visibilityState === 'visible') syncPull();
                }, 60000);
            }
        });
    }

    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') syncStart();
    });
    window.addEventListener('online', function () { syncStart(); });

    var shareTimer = null, shareBusy = false;

    function pushShare() {
        var headers = authHeaders();
        if (!headers) return Promise.reject(new Error('no-account'));
        var payload = sharePayload();
        var who = (S.profile && S.profile.name) || '';
        var title = who
            ? who + ' — ' + (lang() === 'en' ? 'wedding list' : 'قايمة الجهاز')
            : (lang() === 'en' ? 'Wedding list' : 'قايمة الجهاز');
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_push', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ p_title: title, p_payload: payload })
        }).then(function (r) {
            return r.text().then(function (txt) {
                if (!r.ok) throw new Error(txt || ('http ' + r.status));
                var tok = null;
                try { tok = JSON.parse(txt); } catch (e) { tok = txt; }
                if (typeof tok !== 'string' || !tok) throw new Error('bad-token');
                tok = tok.replace(/"/g, '').trim();
                S.settings.shareToken = tok;
                try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
                return tok;
            });
        });
    }

    /* أي تعديل في القايمة بيحدّث اللينك لوحده، بعد شوية ومن غير زحمة */
    function scheduleShareSync() {
        if (shareBusy || shareTimer) return;
        if (!shareToken() || !getSession()) return;
        shareTimer = setTimeout(function () {
            shareTimer = null;
            if (!shareToken() || !getSession()) return;
            shareBusy = true;
            pushShare().catch(function () {}).then(function () { shareBusy = false; });
        }, 5000);
    }

    /* الصفحة اللي بتفتح للي معاه اللينك: قراءة بس، من غير أي تعديل */
    function renderSharedPage(token) {
        document.documentElement.setAttribute('data-theme', 'light');
        document.body.classList.add('share-page');
        var app = document.getElementById('app');
        if (!app) return;
        app.innerHTML = '';
        var wrap = h('div', 'share-wrap');
        var head = h('div', 'share-head');
        var logo = h('img', 'share-logo');
        logo.src = './icons/icon-192.png';
        logo.alt = 'Lina';
        head.appendChild(logo);
        var hb = h('div');
        hb.appendChild(h('div', 'share-brand', 'Lina'));
        hb.appendChild(h('div', 'share-brand-sub', 'قايمة تجهيز الجواز'));
        head.appendChild(hb);
        head.appendChild(h('div', 'spacer'));
        var badge = h('span', 'share-ro', 'قراءة فقط');
        head.appendChild(badge);
        wrap.appendChild(head);
        var body = h('div', 'share-body');
        body.appendChild(h('div', 'share-loading', 'بنجهّب القايمة…'));
        wrap.appendChild(body);
        app.appendChild(wrap);

        fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_read', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_token: token })
        }).then(function (r) { return r.json(); }).then(function (rows) {
            var row = rows && rows[0] ? rows[0] : null;
            if (!row || !row.payload) { fail(); return; }
            paint(row.payload, row.updated_at);
        }).catch(fail);

        function fail() {
            body.innerHTML = '';
            body.appendChild(h('div', 'share-err', 'اللينك ده مش شغال، أو صاحبه قفله.'));
        }

        function paint(data, updatedAt) {
            var L = data.lang === 'en' ? 'en' : 'ar';
            var T = function (ar, en2) { return L === 'en' ? en2 : ar; };
            document.documentElement.setAttribute('lang', L);
            document.documentElement.setAttribute('dir', L === 'ar' ? 'rtl' : 'ltr');
            badge.textContent = T('قراءة فقط', 'View only');
            var sub = head.querySelector('.share-brand-sub');
            if (sub) sub.textContent = T('قايمة تجهيز الجواز', 'Wedding prep list');
            body.innerHTML = '';

            var items = data.items || [];
            var done = items.filter(function (i) { return i.d; }).length;
            var mny = function (n) { return (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }); };
            var cur = L === 'en' ? 'EGP' : 'ج.م';

            body.appendChild(h('div', 'share-title', data.name
                ? (T('قايمة جهاز ', 'Wedding list: ') + data.name)
                : T('قايمة الجهاز', 'Wedding list')));

            var when = new Date(updatedAt || data.updated || Date.now());
            var loc = L === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
            body.appendChild(h('div', 'share-meta', T('آخر تحديث: ', 'Updated: ')
                + when.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' })
                + ' · ' + when.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })));

            var stats = h('div', 'share-stats');
            [[mny(data.total) + ' ' + cur, T('إجمالي القايمة', 'List total')],
             [mny(data.paid) + ' ' + cur, T('اتدفع', 'Paid')],
             [mny(data.left) + ' ' + cur, T('فاضل من الميزانية', 'Left in budget')]].forEach(function (s2) {
                var box = h('div', 'share-stat');
                box.appendChild(h('b', '', s2[0]));
                box.appendChild(h('span', '', s2[1]));
                stats.appendChild(box);
            });
            body.appendChild(stats);

            var prog = h('div', 'share-prog');
            var pr = h('div', 'row');
            pr.appendChild(h('b', '', T('خلص ' + done + ' من ' + items.length, done + ' of ' + items.length + ' ready')));
            pr.appendChild(h('div', 'spacer'));
            pr.appendChild(h('span', 'tiny', T('ناقص ' + (items.length - done), (items.length - done) + ' left')));
            prog.appendChild(pr);
            var bar = h('div', 'progress');
            var fill = h('i');
            fill.style.width = (items.length ? Math.round(done / items.length * 100) : 0) + '%';
            bar.appendChild(fill);
            prog.appendChild(bar);
            body.appendChild(prog);

            (data.cats || []).forEach(function (c) {
                var g = items.filter(function (i) { return i.c === c.id; });
                if (!g.length) return;
                body.appendChild(h('div', 'share-sec', L === 'en' ? c.en : c.ar));
                g.forEach(function (it) {
                    var row = h('div', 'share-row' + (it.d ? ' is-done' : ''));
                    var nm = h('span', 'nm', it.n);
                    nm.setAttribute('dir', 'auto');
                    row.appendChild(nm);
                    var q = Number(it.q) || 1;
                    var line = (Number(it.p) || 0) * q;
                    row.appendChild(h('span', 'pr', (q > 1 ? '×' + q : '') + (line ? (q > 1 ? ' · ' : '') + mny(line) + ' ' + cur : '')));
                    if (it.d) row.appendChild(h('span', 'ok', T('جاهز', 'Ready')));
                    body.appendChild(row);
                });
            });

            body.appendChild(h('div', 'share-foot', T(
                'اللينك ده للقراءة بس. اللي بيفتحه بيشوف القايمة وما يقدرش يعدّل فيها.',
                'This link is view-only. Whoever opens it can read the list and cannot change it.')));
            body.appendChild(h('div', 'share-foot', T(
                'تصميم وتطوير: BSVI Technology', 'Design and development: BSVI Technology')));
            window.scrollTo(0, 0);
        }
    }

    /* ---------------- doc (منقولات) ---------------- */

    function idPhotoField(labelText, key, p) {
        var wrap = h('div', 'field');
        wrap.style.flex = '1 1 150px';
        wrap.style.minWidth = '0';
        wrap.appendChild(h('div', 'label', labelText));
        var holder = h('div', 'row row-wrap id-photo-row');
        if (p[key]) {
            var img = h('img', 'idthumb');
            img.src = p[key];
            img.alt = labelText;
            holder.appendChild(img);
        }
        var cam = h('button', 'btn btn-soft btn-sm', t('docCamera'));
        cam.type = 'button';
        var pick = h('button', 'btn btn-ghost btn-sm', t('docUpload'));
        pick.type = 'button';
        var input = h('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.style.display = 'none';
        input.addEventListener('change', function () {
            var f = input.files && input.files[0];
            if (!f) return;
            shrinkImage(f, function (dataUrl) {
                p[key] = dataUrl;
                save();
                render();
            });
        });
        cam.addEventListener('click', function () { input.setAttribute('capture', 'environment'); input.click(); });
        pick.addEventListener('click', function () { input.removeAttribute('capture'); input.click(); });
        holder.appendChild(cam);
        holder.appendChild(pick);
        holder.appendChild(input);
        wrap.appendChild(holder);
        return wrap;
    }

    function shrinkImage(file, done) {
        var reader = new FileReader();
        reader.onload = function () {
            var img = new Image();
            img.onload = function () {
                var max = 900;
                var scale = Math.min(1, max / Math.max(img.width, img.height));
                var c = document.createElement('canvas');
                c.width = Math.round(img.width * scale);
                c.height = Math.round(img.height * scale);
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                done(c.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = function () { done(String(reader.result)); };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    }

    /* ---------------- deed (منقولات) — من النموذج المعتمد ---------------- */

    var DEED_GROUPS = [
        { id: 'issue', ar: 'بيانات تحرير القائمة', en: 'Execution details' },
        { id: 'husband', ar: 'بيانات الزوج', en: 'Husband' },
        { id: 'wife', ar: 'بيانات الزوجة', en: 'Wife' },
        { id: 'marriage', ar: 'بيانات الزواج', en: 'Marriage' },
        { id: 'home', ar: 'محل الإقامة والتسليم', en: 'Address & delivery' },
        { id: 'witness', ar: 'الشهود', en: 'Witnesses' }
    ];

    function deedData() { return window.LINA_DEED || null; }

    function deedValues() {
        if (!S.profile.deed) S.profile.deed = {};
        return S.profile.deed;
    }

    function fillClause(text, values) {
        return String(text || '').replace(/\{\{(\w+)\}\}/g, function (m, key) {
            var v = values[key];
            if (v == null || v === '') return '................';
            return v;
        });
    }

    function todayISO() {
        var d = new Date();
        var p = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    }

    routes['share'] = function (root) {
        var en = lang() === 'en';
        root.appendChild(h('h1', '', en ? 'Share the list' : 'شارك القايمة'));

        var intro = h('div', 'card stack');
        intro.appendChild(h('p', 'muted', en
            ? 'One link shows your list to whoever you send it to. They read it only: no editing, and no invoices, phone numbers or ID photos.'
            : 'لينك واحد بيوري قايمتك للي انت بعتهوله. بيقراها بس: مفيش تعديل، ومفيش فواتير ولا أرقام ولا صور بطايق.'));
        root.appendChild(intro);

        if (!getSession()) {
            var need = h('div', 'card stack');
            need.appendChild(h('b', '', en ? 'This needs an account' : 'ده محتاج حساب'));
            need.appendChild(h('p', 'muted', en
                ? 'The link lives on your account, so it keeps working when you close the app or change your phone.'
                : 'اللينك مربوط بحسابك، عشان يفضل شغال لو قفلت التطبيق أو غيّرت الموبايل.'));
            var goAcc = h('button', 'btn btn-sm', en ? 'Go to my account' : 'روح لحسابي');
            goAcc.type = 'button';
            goAcc.addEventListener('click', function () { go('#/settings'); });
            need.appendChild(goAcc);
            root.appendChild(need);
            return;
        }

        var card = h('div', 'card stack');
        var state = h('div', 'tiny', en ? 'No link yet.' : 'لسه مفيش لينك.');
        card.appendChild(state);

        var linkBox = h('div', 'stack');
        linkBox.style.display = 'none';
        card.appendChild(linkBox);

        var input = h('input', 'input');
        input.type = 'text';
        input.readOnly = true;
        input.dir = 'ltr';
        input.style.fontSize = '12.5px';
        linkBox.appendChild(input);

        var rowA = h('div', 'row row-wrap');
        var copyBtn = h('button', 'btn btn-sm', en ? 'Copy link' : 'انسخ اللينك');
        copyBtn.type = 'button';
        var waBtn = h('button', 'btn btn-soft btn-sm', en ? 'Send on WhatsApp' : 'ابعت على واتساب');
        waBtn.type = 'button';
        rowA.appendChild(copyBtn);
        rowA.appendChild(waBtn);
        linkBox.appendChild(rowA);

        var rowB = h('div', 'row row-wrap');
        var refreshBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Update the data' : 'حدّث البيانات');
        refreshBtn.type = 'button';
        var revokeBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Turn the link off' : 'الغي اللينك');
        revokeBtn.type = 'button';
        rowB.appendChild(refreshBtn);
        rowB.appendChild(revokeBtn);
        linkBox.appendChild(rowB);

        linkBox.appendChild(h('div', 'tiny', en
            ? 'Anyone with this link can open the list, so only send it to people you trust.'
            : 'أي حد معاه اللينك بيفتح القايمة، فابعته لناس بتثق فيهم بس.'));

        var meta = h('div', 'tiny', '');
        linkBox.appendChild(meta);

        var makeBtn = h('button', 'btn btn-wide', en ? 'Make a share link' : 'اعمل لينك مشاركة');
        makeBtn.type = 'button';
        card.appendChild(makeBtn);
        root.appendChild(card);

        function showLink(tok) {
            input.value = shareLink(tok);
            linkBox.style.display = '';
            makeBtn.style.display = 'none';
            state.style.display = 'none';
        }

        copyBtn.addEventListener('click', function () {
            var done = function () { toast(en ? 'Link copied' : 'اللينك اتنسخ'); };
            var manual = function () { toast(en ? 'Copy it by hand' : 'انسخه بإيدك'); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(input.value).then(done).catch(function () {
                    input.select();
                    try { document.execCommand('copy'); done(); } catch (e) { manual(); }
                });
            } else {
                input.select();
                try { document.execCommand('copy'); done(); } catch (e) { manual(); }
            }
        });

        waBtn.addEventListener('click', function () {
            var msg = en ? 'Our wedding list: ' : 'دي قايمة الجهاز: ';
            window.open('https://wa.me/?text=' + encodeURIComponent(msg + input.value), '_blank');
        });

        refreshBtn.addEventListener('click', function () {
            refreshBtn.disabled = true;
            pushShare().then(function (tok) {
                showLink(tok);
                meta.textContent = en ? 'Updated just now' : 'اتحدّث دلوقتي';
                toast(en ? 'Link updated' : 'اللينك اتحدّث');
            }).catch(function () {
                toast(en ? 'Could not update. Check your connection.' : 'معرفناش نحدّث. بص على النت.');
            }).then(function () { refreshBtn.disabled = false; });
        });

        revokeBtn.addEventListener('click', function () {
            if (!confirm(en
                ? 'Turn the link off? Anyone you sent it to will not be able to open it.'
                : 'تقفل اللينك؟ اللي بعتّهوله مش هيقدر يفتحه.')) return;
            var headers = authHeaders();
            if (!headers) return;
            fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_revoke', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify({ p_token: shareToken() })
            }).then(function (r) {
                if (!r.ok) throw new Error('bad');
                S.settings.shareToken = '';
                save();
                input.value = '';
                linkBox.style.display = 'none';
                makeBtn.style.display = '';
                state.style.display = '';
                state.textContent = en ? 'The link is off.' : 'اللينك اتقفل.';
                toast(en ? 'The link is off' : 'اللينك اتقفل');
            }).catch(function () {
                toast(en ? 'Could not turn it off' : 'معرفناش نقفله');
            });
        });

        makeBtn.addEventListener('click', function () {
            makeBtn.disabled = true;
            state.textContent = en ? 'Working…' : 'بنجهّز…';
            pushShare().then(function (tok) {
                showLink(tok);
                toast(en ? 'Link ready' : 'اللينك جاهز');
            }).catch(function () {
                state.textContent = en ? 'Something went wrong. Try again.' : 'حصلت مشكلة. جرّب تاني.';
                toast(en ? 'Could not make the link' : 'معرفناش نعمل اللينك');
            }).then(function () { makeBtn.disabled = false; });
        });

        var existing = shareToken();
        if (existing) {
            showLink(existing);
            pushShare().then(function (tok) {
                showLink(tok);
                meta.textContent = en ? 'Updated just now' : 'اتحدّث دلوقتي';
            }).catch(function () {});
        }
    };

    routes['doc'] = function (root) {
        var en = lang() === 'en';
        var data = deedData();
        if (!data) {
            root.appendChild(h('div', 'card', 'النموذج لسه مش محمّل.'));
            return;
        }
        var values = deedValues();
        if (!values.issue_date) values.issue_date = todayISO();
        if (!values.husband_full_name && S.profile.name) values.husband_full_name = S.profile.fullName || S.profile.name;
        if (!values.husband_phone && S.profile.phone) values.husband_phone = S.profile.phone;
        if (!values.husband_national_id && S.profile.idNumber) values.husband_national_id = S.profile.idNumber;

        root.appendChild(h('h1', '', t('docTitle')));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Fill the deed details once; the list items and the totals come from your list automatically.'
            : 'املأ بيانات القائمة مرة واحدة، والبنود والإجمالي بييجوا من القايمة أوتوماتيك.'));

        var requiredFields = data.app_fields.filter(function (f) { return f.required; });
        var missing = requiredFields.filter(function (f) { return !String(values[f.key] || '').trim(); });
        var readyCard = h('div', 'card stack');
        readyCard.appendChild(h('h2', '', lang() === 'en' ? 'Readiness check' : 'فحص الجاهزية'));

        function jumpTo(key) {
            var target = document.querySelector('input[data-key="' + key + '"]');
            if (!target) return;
            var box = target.closest('.card') || target;
            box.scrollIntoView({ block: 'center' });
            target.focus();
        }

        var phoneVal = String(values.husband_phone || '').replace(/[\s\-()]/g, '');
        var phoneOk = /^01[0-9]{9}$/.test(phoneVal);
        var itemCount = (S.items || []).length;
        var gid = !!(S.profile && S.profile.groomId);
        var bid = !!(S.profile && S.profile.brideId);
        var w1 = String(values.witness_1_name || '').trim();
        var w2 = String(values.witness_2_name || '').trim();
        var checks = [
            {
                ok: !missing.length,
                label: en ? 'Required fields' : 'البيانات المطلوبة',
                detail: missing.length
                    ? (en ? missing.length + ' of ' + requiredFields.length + ' still missing' : 'ناقص ' + missing.length + ' من ' + requiredFields.length)
                    : (en ? 'all filled' : 'كلها مكتملة'),
                fix: missing.length ? function () { jumpTo(missing[0].key); } : null,
                fixLabel: en ? 'Fill' : 'كمّل'
            },
            {
                ok: itemCount > 0,
                label: en ? 'The list has items' : 'القايمة فيها بنود',
                detail: itemCount ? itemsCount(itemCount) : (en ? 'empty' : 'فاضية'),
                fix: itemCount ? null : function () { go('#/list'); },
                fixLabel: en ? 'Open the list' : 'افتح القايمة'
            },
            {
                ok: gid && bid,
                label: en ? 'Both ID photos' : 'صورتي البطاقة',
                detail: (gid && bid) ? (en ? 'both added' : 'الاتنين مرفوعين')
                    : (en ? (gid ? 'the wife photo is missing' : bid ? 'the husband photo is missing' : 'both missing')
                        : (gid ? 'ناقصة بطاقة الزوجة' : bid ? 'ناقصة بطاقة الزوج' : 'الاتنين ناقصين')),
                fix: (gid && bid) ? null : function () { go('#/settings'); },
                fixLabel: en ? 'Add them' : 'ارفعهم'
            },
            {
                ok: !!(w1 && w2),
                label: en ? 'Two witnesses' : 'الشاهدين',
                detail: (w1 && w2) ? (en ? 'both written' : 'مكتوبين') : (en ? 'names still missing' : 'الأسماء لسه ناقصة'),
                fix: (w1 && w2) ? null : function () { jumpTo(w1 ? 'witness_2_name' : 'witness_1_name'); },
                fixLabel: en ? 'Write' : 'اكتب'
            },
            {
                ok: phoneOk,
                label: en ? 'Mobile number' : 'رقم الموبايل',
                detail: phoneOk ? (en ? 'looks right' : 'شكله مظبوط')
                    : (phoneVal ? (en ? phoneVal.length + ' digits, an Egyptian mobile is 11 starting 01' : phoneVal.length + ' رقم، والمصري 11 رقم ويبدأ بـ 01')
                        : (en ? 'not written yet' : 'لسه مكتوب')),
                fix: phoneOk ? null : function () { jumpTo('husband_phone'); },
                fixLabel: en ? 'Fix' : 'صحّح'
            },
            {
                ok: !!S.deedReviewedSig,
                label: en ? 'Reviewed and saved' : 'راجعت وحفظت',
                detail: S.deedReviewedSig ? (en ? 'saved' : 'محفوظ') : (en ? 'review, save, then download' : 'راجع واحفظ، وبعدين نزّل'),
                fix: S.deedReviewedSig ? null : function () { saveDeed(); },
                fixLabel: en ? 'Save now' : 'احفظ دلوقتي'
            }
        ];
        var notReady = checks.filter(function (c) { return !c.ok; }).length;
        checks.forEach(function (c) {
            var rowC = h('div', 'kv');
            rowC.style.alignItems = 'center';
            rowC.style.padding = '9px 0';
            var left = h('div');
            left.style.display = 'flex';
            left.style.flexDirection = 'column';
            left.style.gap = '1px';
            var mark = h('b', '', c.ok ? '\u2713' : '\u2717');
            mark.style.color = c.ok ? '#2e8b57' : '#c0305f';
            mark.style.marginInlineEnd = '6px';
            var lab = h('span', '', '');
            lab.style.lineHeight = '1.35';
            lab.appendChild(mark);
            lab.appendChild(document.createTextNode(c.label));
            left.appendChild(lab);
            var det = h('div', 'tiny', c.detail);
            det.style.lineHeight = '1.45';
            left.appendChild(det);
            rowC.appendChild(left);
            if (c.fix) {
                var fixBtn = h('button', 'btn btn-ghost btn-sm', c.fixLabel);
                fixBtn.type = 'button';
                fixBtn.addEventListener('click', c.fix);
                rowC.appendChild(fixBtn);
            }
            readyCard.appendChild(rowC);
        });
        if (notReady) {
            readyCard.appendChild(h('p', 'muted', en
                ? notReady + ' thing' + (notReady === 1 ? '' : 's') + ' left before printing.'
                : 'فاضل ' + notReady + ' حاجة قبل ما تطبع.'));
        } else {
            readyCard.appendChild(h('p', 'muted', en
                ? 'Everything is in place. Print two originals with the same serial, and sign every page.'
                : 'كل حاجة تمام. اطبع نسختين أصليتين بنفس رقم القائمة، ووقّع على كل صفحة.'));
        }
        root.appendChild(readyCard);

        var form = h('div', 'stack');
        form.style.margin = '12px 0';

        DEED_GROUPS.forEach(function (group) {
            var fields = data.app_fields.filter(function (f) {
                return f.key.split('_')[0] === group.id && f.required;
            });
            if (!fields.length) return;
            var card = h('div', 'card stack');
            var head = h('div', 'row');
            head.appendChild(h('h2', '', lang() === 'en' ? group.en : group.ar));
            head.appendChild(h('div', 'spacer'));
            var groupMissing = fields.some(function (f) { return !String(values[f.key] || '').trim(); });
            var toggle = h('button', 'btn btn-ghost btn-sm', 'افتح ▾');
            toggle.type = 'button';
            head.appendChild(toggle);
            card.appendChild(head);
            var body = h('div', 'stack');
            var open = group.id === 'issue' || group.id === 'husband' || groupMissing;
            body.style.display = open ? '' : 'none';
            toggle.textContent = open ? 'اقفل ▴' : 'افتح ▾';
            toggle.addEventListener('click', function () {
                body.style.display = body.style.display === 'none' ? '' : 'none';
                toggle.textContent = body.style.display === 'none' ? 'افتح ▾' : 'اقفل ▴';
            });
            fields.forEach(function (f) {
                var input = textInput(lang() === 'en' ? f.label_en : f.label_ar, f.type === 'date' ? 'date' : (f.type === 'number' ? 'number' : 'text'), '');
                input.input.value = values[f.key] || '';
                input.input.dataset.key = f.key;
                if (f.validation) input.input.dataset.rx = f.validation;
                if (f.type === 'date') {
                    var hint = h('div', 'tiny', '');
                    var paint = function () {
                        hint.textContent = input.input.value
                            ? formatDeedDate(input.input.value, false)
                            : (lang() === 'en' ? 'day / month / year' : 'يوم / شهر / سنة');
                    };
                    paint();
                    input.input.addEventListener('change', paint);
                    input.input.addEventListener('input', paint);
                    input.wrap.appendChild(hint);
                }
                body.appendChild(input.wrap);
            });
            card.appendChild(body);
            form.appendChild(card);
        });

        var ids = h('div', 'card stack');
        ids.appendChild(h('h2', '', lang() === 'en' ? 'ID photos' : 'صور البطاقات'));
        var idRow = h('div', 'row row-wrap');
        idRow.appendChild(idPhotoField(lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج', 'groomId', S.profile));
        idRow.appendChild(idPhotoField(lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة', 'brideId', S.profile));
        ids.appendChild(idRow);
        form.appendChild(ids);
        root.appendChild(form);

        var err = h('p', 'error', '');
        root.appendChild(err);

        /* الشكل المطلوب: مراجعة ← حفظ ← تحميل.
           التحميل ممنوع قبل ما القايمة تتراجع وتتحفظ، عشان زرار التحميل ما يبقاش هو خطوة المراجعة. */
        function deedSig() {
            var photos = (S.profile.groomId ? 'g1' : 'g0') + (S.profile.brideId ? 'b1' : 'b0');
            var items = (S.items || []).map(function (it) {
                return it.id + '|' + it.name + '|' + it.price + '|' + it.qty + '|' + (it.paid ? 1 : 0);
            }).join(',');
            return JSON.stringify(values) + '|' + photos + '|' + items + '|' + totals().total;
        }

        function collect() {
            err.textContent = '';
            var bad = null;
            var inputs = document.querySelectorAll('input[data-key]');
            Array.prototype.forEach.call(inputs, function (input) {
                var key = input.dataset.key;
                var rx = input.dataset.rx;
                var val = input.value.trim();
                if (rx && val && !new RegExp(rx).test(val)) {
                    input.classList.add('bad');
                    bad = bad || (lang() === 'en' ? 'Check this field: ' : 'راجع الخانة دي: ') + key;
                    return;
                }
                input.classList.remove('bad');
                values[key] = val;
            });
            if (bad) return bad;
            if (!values.husband_national_id) {
                return lang() === 'en' ? 'National ID is required (14 digits).' : 'اكتب رقم البطاقة (14 رقم).';
            }
            S.profile.idNumber = values.husband_national_id;
            S.profile.fullName = values.husband_full_name || S.profile.fullName;
            return '';
        }

        function saveDeed() {
            var problem = collect();
            if (problem) { err.textContent = problem; toast(problem); return problem; }
            S.deedReviewedSig = deedSig();
            save();
            render();
            toast(t('saved'));
            return '';
        }

        function exportPdfLang(targetLang, btn) {
            var cur = lang();
            if (targetLang === cur) { runExport(btn); return; }
            var problem = collect();
            if (problem) { toast(problem); return; }
            if (S.deedReviewedSig !== deedSig()) {
                toast(cur === 'en' ? 'Save the list first.' : 'احفظ القايمة الأول.');
                return;
            }
            S.settings.lang = targetLang;
            save();
            render();
            setTimeout(function () {
                buildDocPdf().then(function (info) {
                    toast((STR[targetLang] || STR.ar).pdfDone.replace('{n}', info.pages));
                }, function () {
                    toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
                }).then(function () {
                    S.settings.lang = cur;
                    save();
                    render();
                });
            }, 600);
        }

        function runExport(btn) {
            var label = btn.textContent;
            btn.disabled = true;
            btn.textContent = t('preparing');
            buildDocPdf().then(function (info) {
                btn.disabled = false;
                btn.textContent = label;
                toast(t('pdfDone').replace('{n}', info.pages));
            }, function (error) {
                btn.disabled = false;
                btn.textContent = label;
                toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
            });
        }

        function exportNow(btn) {
            var problem = collect();
            if (problem || S.deedReviewedSig !== deedSig()) {
                toast(lang() === 'en'
                    ? 'Review the list and save it first, then download.'
                    : 'راجع القايمة واحفظها الأول، وبعدين نزّل الـPDF.');
                openReview();
                return;
            }
            runExport(btn);
        }

        function openReview() {
            var problem = collect();
            openSheet(lang() === 'en' ? 'Review the list' : 'مراجعة القايمة', function (sheet, close) {
                var body = h('div', 'stack');
                sheet.appendChild(body);

                function paint() {
                    body.innerHTML = '';
                    var tot = totals();
                    var missNow = requiredFields.filter(function (f) { return !String(values[f.key] || '').trim(); });
                    var saved = !problem && S.deedReviewedSig === deedSig();

                    body.appendChild(h('p', 'muted', lang() === 'en'
                        ? 'Check every line, the totals and the two ID photos, then save, then download.'
                        : 'راجع كل سطر والإجمالي وصورتي البطاقة، وبعدين احفظ، وبعد كده نزّل الـPDF.'));

                    var sum = h('div', 'card stack');
                    sum.appendChild(h('h3', '', lang() === 'en' ? 'The numbers' : 'الأرقام'));
                    [
                        [lang() === 'en' ? 'Items' : 'البنود', S.items.length + ' ' + t('items')],
                        [lang() === 'en' ? 'List total' : 'إجمالي القايمة', money(tot.total) + ' ' + cur()],
                        [lang() === 'en' ? 'Paid' : 'اتدفع', money(tot.paid) + ' ' + cur()],
                        [lang() === 'en' ? 'Still to pay' : 'فاضل علينا', money(tot.spentLeft) + ' ' + cur()]
                    ].forEach(function (r) {
                        var kv = h('div', 'kv');
                        kv.appendChild(h('span', '', r[0]));
                        var b = h('b', '', r[1]);
                        b.setAttribute('dir', 'auto');
                        kv.appendChild(b);
                        sum.appendChild(kv);
                    });
                    body.appendChild(sum);

                    var ph = h('div', 'card stack');
                    ph.appendChild(h('h3', '', lang() === 'en' ? 'ID photos' : 'صور البطاقتين'));
                    var prow = h('div', 'row row-wrap');
                    [['groomId', lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج'], ['brideId', lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة']].forEach(function (pair) {
                        var cell = h('div', 'field');
                        cell.style.flex = '1 1 140px';
                        cell.style.minWidth = '0';
                        cell.appendChild(h('div', 'label', pair[1]));
                        if (S.profile[pair[0]]) {
                            var im = h('img', 'idthumb');
                            im.src = S.profile[pair[0]];
                            im.alt = pair[1];
                            cell.appendChild(im);
                        } else {
                            var none = h('div', 'tiny', lang() === 'en' ? 'Not added yet' : 'لسه ما اترفعتش');
                            none.style.color = '#c0305f';
                            cell.appendChild(none);
                        }
                        prow.appendChild(cell);
                    });
                    ph.appendChild(prow);
                    body.appendChild(ph);

                    var fieldsCard = h('div', 'card stack');
                    fieldsCard.appendChild(h('h3', '', lang() === 'en' ? 'Every line' : 'كل سطر'));
                    if (missNow.length) {
                        var mline = h('p', 'tiny', (lang() === 'en' ? 'Missing ' : 'ناقص ') + missNow.length + (lang() === 'en' ? ' of ' : ' من ') + requiredFields.length);
                        mline.style.color = '#c0305f';
                        fieldsCard.appendChild(mline);
                    } else {
                        fieldsCard.appendChild(h('p', 'tiny', lang() === 'en' ? 'Every required field is filled.' : 'كل الخانات المطلوبة مكتملة.'));
                    }
                    DEED_GROUPS.forEach(function (group) {
                        var gfields = requiredFields.filter(function (f) { return f.key.split('_')[0] === group.id; });
                        if (!gfields.length) return;
                        fieldsCard.appendChild(h('div', 'label', lang() === 'en' ? group.en : group.ar));
                        gfields.forEach(function (f) {
                            var kv = h('div', 'kv');
                            kv.appendChild(h('span', '', lang() === 'en' ? f.label_en : f.label_ar));
                            var v = String(values[f.key] || '').trim();
                            if (v && f.type === 'date') v = formatDeedDate(v, false);
                            var b = h('b', '', v || (lang() === 'en' ? 'missing' : 'ناقص'));
                            b.setAttribute('dir', 'auto');
                            if (!v) b.style.color = '#c0305f';
                            kv.appendChild(b);
                            fieldsCard.appendChild(kv);
                        });
                    });
                    body.appendChild(fieldsCard);

                    if (problem) body.appendChild(h('p', 'error', problem));
                    if (saved) {
                        body.appendChild(h('p', 'tiny', lang() === 'en'
                            ? 'Saved. You can download the PDF now.'
                            : 'اتحفظت. تقدر تنزّل الـPDF دلوقتي.'));
                    }

                    var saveB = h('button', 'btn btn-wide', lang() === 'en' ? 'Save' : 'حفظ');
                    saveB.type = 'button';
                    saveB.addEventListener('click', function () {
                        problem = saveDeed();
                        paint();
                    });
                    body.appendChild(saveB);

                    var dl = h('button', 'btn btn-soft btn-wide', t('downloadPdf'));
                    dl.type = 'button';
                    if (!saved) {
                        dl.disabled = true;
                        dl.style.opacity = '.55';
                    }
                    dl.addEventListener('click', function () {
                        if (S.deedReviewedSig !== deedSig()) {
                            toast(lang() === 'en' ? 'Save the list first.' : 'احفظ القايمة الأول.');
                            return;
                        }
                        runExport(dl);
                    });
                    body.appendChild(dl);

                    var back2 = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Back to editing' : 'رجوع للتعديل');
                    back2.type = 'button';
                    back2.addEventListener('click', close);
                    body.appendChild(back2);
                }
                paint();
            });
        }

        var saveBtn = h('button', 'btn btn-soft btn-sm', t('save'));
        saveBtn.type = 'button';
        saveBtn.addEventListener('click', function () { saveDeed(); });
        root.appendChild(saveBtn);

        root.appendChild(deedPreview(data, values));

        var bar = h('div', 'doc-bar');
        var barReview = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Review' : 'نراجع');
        barReview.type = 'button';
        barReview.addEventListener('click', function () { openReview(); });
        bar.appendChild(barReview);
        var barSave = h('button', 'btn btn-ghost btn-sm', t('save'));
        barSave.type = 'button';
        barSave.addEventListener('click', function () { saveDeed(); });
        bar.appendChild(barSave);
        var pdfLang = lang();
        var pdfLangSel = h('select', 'select');
        pdfLangSel.style.maxWidth = '104px';
        pdfLangSel.style.flex = '0 0 auto';
        [['ar', lang() === 'en' ? 'Arabic' : 'عربي'], ['en', 'English']].forEach(function (o) {
            var op = h('option', '', o[1]);
            op.value = o[0];
            if (o[0] === pdfLang) op.selected = true;
            pdfLangSel.appendChild(op);
        });
        pdfLangSel.addEventListener('change', function () { pdfLang = pdfLangSel.value; });
        bar.appendChild(pdfLangSel);
        var barPdf = h('button', 'btn btn-sm', t('downloadPdf'));
        barPdf.type = 'button';
        barPdf.addEventListener('click', function () { exportPdfLang(pdfLang, barPdf); });
        bar.appendChild(barPdf);
        root.appendChild(bar);
        document.body.classList.add('has-docbar');

        /* هامش آخر الصفحة = ارتفاع الشريط الفعلي + مسافة، بيتحدّث لو الشريط اتغيّر حجمه */
        function syncDocbar() {
            var h = Math.ceil(bar.getBoundingClientRect().height);
            if (h) document.body.style.setProperty('--docbar-h', h + 'px');
        }
        syncDocbar();
        window.__docbarSync = syncDocbar;
        if (!window.__docbarListener) {
            window.__docbarListener = true;
            window.addEventListener('resize', function () { if (window.__docbarSync) window.__docbarSync(); });
        }
    };

    function formatDeedDate(iso, wantDay) {
        if (!iso) return '';
        var d = new Date(iso + 'T00:00:00');
        if (isNaN(d.getTime())) return iso;
        var locale = lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
        if (wantDay) return d.toLocaleDateString(locale, { weekday: 'long' });
        return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    }

    function deedPreview(data, values) {
        var vars = {};
        for (var vk in values) if (Object.prototype.hasOwnProperty.call(values, vk)) vars[vk] = values[vk];
        if (vars.issue_date) {
            vars.issue_date_day = formatDeedDate(vars.issue_date, true);
            vars.issue_date = formatDeedDate(vars.issue_date, false);
        }
        values = vars;
        var doc = h('div', 'doc');
        doc.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
        doc.appendChild(h('div', 'doc-role', roleOf() === 'bride'
            ? (lang() === 'en' ? "Bride's List" : 'قايمة العروسة')
            : (lang() === 'en' ? "Groom's List" : 'قايمة العريس')));
        doc.appendChild(h('h2', '', lang() === 'en' ? (data.document.title_en || 'List of movables') : (data.document.title_ar || 'قائمة المنقولات')));
        if (!S.deedSerial) {
            S.deedSerial = 'LN-' + todayISO().replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
            save();
        }
        doc.appendChild(h('div', 'doc-sub', (lang() === 'en' ? 'List no. ' : 'رقم القائمة: ') + S.deedSerial + ' · ' + (lang() === 'en' ? 'two originals with the same number, one with each spouse' : 'نسختان أصليتان بنفس الرقم، أصل بيد كل طرف')));
        if (data.document.subtitle_ar || data.document.subtitle_en) {
            doc.appendChild(h('div', 'doc-sub', lang() === 'en' ? (data.document.subtitle_en || '') : (data.document.subtitle_ar || '')));
        }

        data.clauses.filter(function (c) { return c.required; }).forEach(function (clause) {
            var text = lang() === 'en' ? clause.text_en : clause.text_ar;
            var p = h('p');
            p.style.margin = '0 0 8px';
            p.textContent = (lang() === 'en' ? clause.title_en : clause.title_ar) + ': ' + fillClause(text, values);
            doc.appendChild(p);
        });

        /* ملاحظة اختيارية (زي التوثيق): تظهر كملاحظة، مش كبند في الإقرار */
        (data.optional_blocks || []).forEach(function (b) {
            var note = h('p', 'doc-note');
            note.style.margin = '0 0 10px';
            note.style.fontSize = '11px';
            note.style.lineHeight = '1.7';
            note.style.color = '#5c4a52';
            note.style.background = '#fbf3df';
            note.style.border = '1px solid #efe0b8';
            note.style.borderRadius = '8px';
            note.style.padding = '8px 10px';
            note.textContent = (lang() === 'en'
                ? 'Optional note — notarisation is optional: '
                : 'ملاحظة اختيارية — التوثيق اختياري: ')
                + (lang() === 'en' ? b.title_en : b.title_ar) + ' — '
                + fillClause(lang() === 'en' ? b.text_en : b.text_ar, values);
            doc.appendChild(note);
        });

        var cols = data.items_table.printed_columns || [];
        var table = h('table');
        var thead = h('tr');
        cols.forEach(function (c) { thead.appendChild(h('th', '', lang() === 'en' ? c.label_en : c.label_ar)); });
        table.appendChild(thead);
        var otherItems = S.items.filter(function (it) { return it.cat !== 'gold'; });
        var goldItems = S.items.filter(function (it) { return it.cat === 'gold'; });
        otherItems.forEach(function (it, index) {
            var tr = h('tr');
            cols.forEach(function (c) {
                var cell = '';
                if (c.key === 'seq') cell = String(index + 1);
                else if (c.key === 'item_line') {
                    var lineTxt = it.name + (it.note ? ' — ' + it.note : '');
                    var wG = it.warranty || {};
                    var wBits = [];
                    var wUntil = wG.until ? String(wG.until).slice(0, 10) : '';
                    var wYears = Number(wG.years) || 0;
                    if (wUntil) wBits.push((lang() === 'en' ? 'warranty to ' : 'ضمان لحد ') + formatDeedDate(wUntil, false));
                    else if (wYears) wBits.push('ضمان ' + wYears + (wYears === 1 ? ' سنة' : ' سنين'));
                    if (wG.place) wBits.push(wG.place);
                    if (wBits.length) lineTxt += ' (' + wBits.join(' · ') + ')';
                    cell = lineTxt;
                }
                else if (c.key === 'qty') cell = String(it.qty || 1);
                else if (c.key === 'unit_price') cell = money(it.price);
                else if (c.key === 'total_price') cell = money((Number(it.price) || 0) * (Number(it.qty) || 1));
                var td = h('td', '', cell);
                td.setAttribute('dir', 'auto');
                tr.appendChild(td);
            });
            table.appendChild(tr);
        });
        doc.appendChild(table);

        if (goldItems.length) {
            doc.appendChild(h('h2', '', lang() === 'en' ? 'Gold' : 'المصوغات'));
            var gTable = h('table');
            var gHead = h('tr');
            [(lang() === 'en' ? 'No.' : 'م'), (lang() === 'en' ? 'Description' : 'البيان'), (lang() === 'en' ? 'Pieces' : 'العدد'), (lang() === 'en' ? 'Karat' : 'العيار'), (lang() === 'en' ? 'Weight (g)' : 'الوزن (جرام)'), (lang() === 'en' ? 'Price' : 'الثمن')].forEach(function (lbl) {
                gHead.appendChild(h('th', '', lbl));
            });
            gTable.appendChild(gHead);
            var goldGrams = 0, goldValue = 0;
            goldItems.forEach(function (it, index) {
                var grams = Number(it.gold && it.gold.grams) || 0;
                var val = (Number(it.price) || 0) * (Number(it.qty) || 1);
                goldGrams += grams;
                goldValue += val;
                var tr = h('tr');
                [String(index + 1), it.name + (it.note ? ' — ' + it.note : ''), String(it.qty || 1), String((it.gold && it.gold.karat) || '—'), grams ? String(grams) : '—', val ? money(val) : '—'].forEach(function (cell) {
                    var td = h('td', '', cell);
                    td.setAttribute('dir', 'auto');
                    tr.appendChild(td);
                });
                gTable.appendChild(tr);
            });
            doc.appendChild(gTable);
            var gRow = h('div', 'doc-row');
            gRow.appendChild(h('b', '', (lang() === 'en' ? 'Gold total: ' : 'إجمالي المصوغات: ') + goldGrams + (lang() === 'en' ? ' g' : ' جرام') + (goldValue ? ' · ' + money(goldValue) + ' ' + cur() : '')));
            doc.appendChild(gRow);
        }

        var tot = totals();
        var rowTotal = h('div', 'doc-row');
        rowTotal.appendChild(h('b', '', t('total') + ': ' + money(tot.total) + ' ' + cur()));
        doc.appendChild(rowTotal);
        var rowWords = h('div', 'doc-row');
        rowWords.appendChild(h('span', '', t('totalWords') + ': ' + numberToWords(tot.total)));
        doc.appendChild(rowWords);

        var annex = h('div');
        annex.style.marginTop = '10px';
        if (S.profile.groomId) {
            annex.appendChild(h('div', 'tiny', lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج'));
            var gi = h('img', 'idthumb');
            gi.src = S.profile.groomId;
            annex.appendChild(gi);
        }
        if (S.profile.brideId) {
            annex.appendChild(h('div', 'tiny', lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة'));
            var bi = h('img', 'idthumb');
            bi.src = S.profile.brideId;
            annex.appendChild(bi);
        }
        if (annex.children.length) doc.appendChild(annex);

        var sign = h('div', 'doc-sign');
        sign.appendChild(h('span', '', (lang() === 'en' ? 'Husband signature' : 'توقيع الزوج') + ': ____________'));
        sign.appendChild(h('span', '', (lang() === 'en' ? 'Wife signature' : 'توقيع الزوجة') + ': ____________'));
        doc.appendChild(sign);
        var wit = h('div', 'doc-sign');
        var w1 = values.witness_1_name ? values.witness_1_name + (values.witness_1_national_id ? ' · ' + (lang() === 'en' ? 'ID ' : 'بطاقة ') + values.witness_1_national_id : '') : '____________';
        var w2 = values.witness_2_name ? values.witness_2_name + (values.witness_2_national_id ? ' · ' + (lang() === 'en' ? 'ID ' : 'بطاقة ') + values.witness_2_national_id : '') : '____________';
        wit.appendChild(h('span', '', (lang() === 'en' ? 'Witness 1' : 'الشاهد الأول') + ': ' + w1));
        wit.appendChild(h('span', '', (lang() === 'en' ? 'Witness 2' : 'الشاهد الثاني') + ': ' + w2));
        doc.appendChild(wit);
        var deliv = h('div', 'doc-sign');
        deliv.appendChild(h('span', '', (lang() === 'en' ? 'Delivery place' : 'مكان التسليم') + ': ' + (values.home_city || '____________')));
        deliv.appendChild(h('span', '', (lang() === 'en' ? 'Delivery date' : 'تاريخ التسليم') + ': ' + (values.issue_date ? formatDeedDate(values.issue_date, false) : '____________')));
        doc.appendChild(deliv);
        return doc;
    }

    /* ---------------- numbers to words ---------------- */

    function numberToWords(n) {
        n = Math.round(Number(n) || 0);
        if (lang() === 'en') return wordsEn(n) + ' EGP';
        return wordsArFormal(n);
    }

    /* تفقيط رسمي للمبلغ في ورقة المنقولات (فصحى قانونية) */
    function wordsArFormal(n) {
        n = Math.round(Number(n) || 0);
        if (n === 0) return 'صفر جنيه مصري';
        var ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
        var teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
        var tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
        var hundreds = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

        function under1000(x, construct) {
            var out = [];
            var hd = Math.floor(x / 100), rest = x % 100;
            if (hd) out.push(construct && hd === 2 ? 'مائتا' : hundreds[hd]);
            if (rest >= 10 && rest < 20) out.push(teens[rest - 10]);
            else {
                var tn = Math.floor(rest / 10), on = rest % 10;
                if (on && tn) out.push(ones[on] + ' و' + tens[tn]);
                else if (on) out.push(ones[on]);
                else if (tn) out.push(tens[tn]);
            }
            return out.join(' و');
        }

        function scale(g, one, two, few, many, more) {
            var last = g % 100;
            if (g === 1) return one;
            if (g === 2) return two;
            if (last >= 3 && last <= 10) return under1000(g) + ' ' + few;
            if (last === 1) return under1000(g - 1) + ' و' + one;
            if (last === 2) return under1000(g - 2) + ' و' + two;
            return under1000(g) + ' ' + (more ? many : (few === 'آلاف' ? 'ألف' : few === 'ملايين' ? 'مليون' : few));
        }

        var millions = Math.floor(n / 1000000);
        var thousands = Math.floor((n % 1000000) / 1000);
        var rest = n % 1000;
        var parts = [];
        if (millions) parts.push(scale(millions, 'مليون', 'مليونان', 'ملايين', 'مليوناً', thousands || rest));
        if (thousands) parts.push(scale(thousands, 'ألف', 'ألفان', 'آلاف', 'ألفاً', rest));
        var head = parts.join(' و');

        function tailOf(r) {
            if (r === 1) return 'جنيه مصري واحد';
            if (r === 2) return 'جنيهان';
            if (r >= 3 && r <= 10) return under1000(r, false) + ' جنيهات';
            return under1000(r, true) + ' جنيه مصري';
        }

        if (!head) return tailOf(rest);
        if (!rest) return head + ' جنيه مصري';
        return head + ' و' + tailOf(rest);
    }

    function wordsEn(n) {
        if (n === 0) return 'zero';
        var ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
        var tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
        function under1000(x) {
            var out = [];
            var hd = Math.floor(x / 100), rest = x % 100;
            if (hd) out.push(ones[hd] + ' hundred');
            if (rest < 20) { if (rest) out.push(ones[rest]); }
            else {
                var tn = Math.floor(rest / 10), on = rest % 10;
                out.push(tens[tn] + (on ? '-' + ones[on] : ''));
            }
            return out.join(' ');
        }
        var parts = [];
        var millions = Math.floor(n / 1000000);
        var thousands = Math.floor((n % 1000000) / 1000);
        var rest = n % 1000;
        if (millions) parts.push(under1000(millions) + ' million');
        if (thousands) parts.push(under1000(thousands) + ' thousand');
        if (rest) parts.push(under1000(rest));
        return parts.join(' ');
    }

    /* ---------------- pdf ---------------- */

    function loadScriptOnce(src) {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-src="' + src + '"]');
            if (existing) { resolve(); return; }
            var sc = document.createElement('script');
            sc.src = src;
            sc.dataset.src = src;
            sc.onload = function () { resolve(); };
            sc.onerror = function () { reject(new Error('load-failed')); };
            document.head.appendChild(sc);
        });
    }

    /* PDF القايمة من شاشة القايمة نفسها، من غير ما ننقل المستخدم لصفحة تانية */
    function downloadListPdf(btn) {
        var en = lang() === 'en';
        var items = S.items || [];
        if (!items.length) { toast(en ? 'Add a few items first.' : 'ضيف بنود الأول.'); return; }
        var label = btn.textContent;
        btn.disabled = true;
        btn.textContent = t('preparing');
        var holder = h('div', 'doc');
        holder.setAttribute('dir', isRTL() ? 'rtl' : 'ltr');
        holder.style.position = 'fixed';
        holder.style.left = '-10000px';
        holder.style.top = '0';
        holder.style.width = '800px';
        holder.style.background = '#ffffff';
        holder.style.padding = '28px';
        holder.appendChild(h('h1', '', en ? 'Wedding preparation list' : 'قايمة تجهيز الجواز'));
        var who = (S.profile && S.profile.name) || '';
        var metaTxt = who + (who ? ' · ' : '') + new Date().toLocaleDateString('en-GB');
        var meta = h('div', '', metaTxt);
        meta.style.cssText = 'color:#666;font-size:12px;margin:0 0 14px';
        holder.appendChild(meta);
        var table = h('table');
        table.style.cssText = 'width:100%;border-collapse:collapse;font-size:13px';
        var thead = h('thead');
        var trh = h('tr');
        (en ? ['Item', 'Qty', 'Price', 'Who pays', 'Total'] : ['البند', 'العدد', 'السعر', 'مين هيدفع', 'الإجمالي']).forEach(function (x) {
            var th = h('th', '', x);
            th.style.cssText = 'text-align:' + (isRTL() ? 'right' : 'left') + ';padding:8px 6px;border-bottom:2px solid #e889a8;font-size:12px';
            trh.appendChild(th);
        });
        thead.appendChild(trh);
        table.appendChild(thead);
        var tb = h('tbody');
        var total = 0;
        items.forEach(function (it) {
            var qty = Number(it.qty) || 1;
            var price = Number(it.price) || 0;
            var line = qty * price;
            total += line;
            var tr = h('tr');
            [String(it.name || ''), String(qty), money(price), String(it.who || ''), money(line)].forEach(function (v) {
                var td = h('td', '', v);
                td.style.cssText = 'padding:7px 6px;border-bottom:1px solid #eee';
                tr.appendChild(td);
            });
            tb.appendChild(tr);
        });
        table.appendChild(tb);
        holder.appendChild(table);
        var totRow = h('div', '', (en ? 'Total: ' : 'الإجمالي: ') + money(total) + ' ' + cur());
        totRow.style.cssText = 'margin-top:14px;font-weight:800;font-size:15px';
        holder.appendChild(totRow);
        if (Number(S.budget)) {
            var leftRow = h('div', '', (en ? 'Left in budget: ' : 'فاضل من الميزانية: ') + money(Number(S.budget) - total) + ' ' + cur());
            leftRow.style.cssText = 'margin-top:6px;font-size:13px;color:#666';
            holder.appendChild(leftRow);
        }
        document.body.appendChild(holder);
        buildDocPdf(holder).then(function (info) {
            if (holder.parentNode) holder.remove();
            btn.disabled = false;
            btn.textContent = label;
            toast(t('pdfDone').replace('{n}', info.pages));
        }, function () {
            if (holder.parentNode) holder.remove();
            btn.disabled = false;
            btn.textContent = label;
            toast(en ? 'Could not build the PDF now. Try again in a moment.' : 'مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
        });
    }

    function buildDocPdf(target) {
        var doc = target || $('.doc');
        if (!doc) return Promise.reject(new Error('no-doc'));
        return loadScriptOnce('./vendor/html2canvas.min.js')
            .then(function () { return loadScriptOnce('./vendor/jspdf.umd.min.js'); })
            .then(function () {
                return window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
            })
            .then(function (canvas) {
                var jsPDF = window.jspdf.jsPDF;
                var pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
                var pw = pdf.internal.pageSize.getWidth();
                var ph = pdf.internal.pageSize.getHeight();
                var margin = 20;
                var footerH = 24;
                var imgW = pw - margin * 2;
                var perPage = Math.floor(canvas.width * (ph - margin * 2 - footerH) / imgW);
                var docRect = doc.getBoundingClientRect();
                var ratio = canvas.height / docRect.height;
                var cuts = [];
                var rows = doc.querySelectorAll('tr');
                for (var i = 0; i < rows.length; i++) {
                    var r = rows[i].getBoundingClientRect();
                    var b = Math.round((r.bottom - docRect.top) * ratio);
                    if (b > 20 && b < canvas.height - 20) cuts.push(b);
                }
                cuts.sort(function (a, b) { return a - b; });
                var blocks = [];
                var tables = doc.querySelectorAll('table');
                for (var ti = 0; ti < tables.length; ti++) {
                    var tr2 = tables[ti].getBoundingClientRect();
                    blocks.push({ top: Math.round((tr2.top - docRect.top) * ratio), bottom: Math.round((tr2.bottom - docRect.top) * ratio) });
                }
                var y = 0, page = 0, guard = 0;
                while (y < canvas.height && guard < 40) {
                    guard++;
                    var limit = y + perPage;
                    var cut = canvas.height;
                    if (limit < canvas.height) {
                        cut = limit;
                        var best = -1;
                        for (var j = 0; j < cuts.length; j++) {
                            if (cuts[j] > y + 8 && cuts[j] <= limit && cuts[j] > best) best = cuts[j];
                        }
                        if (best > 0) cut = best;
                        for (var bi = 0; bi < blocks.length; bi++) {
                            var blk = blocks[bi];
                            if (blk.top < cut && cut < blk.bottom) {
                                if (blk.top > y + 40) cut = blk.top;
                                else if (blk.bottom - blk.top < perPage) cut = blk.bottom;
                            }
                        }
                        if (cut <= y + 8) cut = Math.min(y + perPage, canvas.height);
                    }
                    var part = document.createElement('canvas');
                    part.width = canvas.width;
                    part.height = cut - y;
                    var ctx = part.getContext('2d');
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(0, 0, part.width, part.height);
                    ctx.drawImage(canvas, 0, y, canvas.width, part.height, 0, 0, canvas.width, part.height);
                    if (page > 0) pdf.addPage();
                    pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', margin, margin, imgW, part.height * imgW / canvas.width);
                    y = cut;
                    page++;
                }
                var totalPages = page;
                var serial = S.deedSerial || '';
                for (var pi = 1; pi <= totalPages; pi++) {
                    pdf.setPage(pi);
                    pdf.setFontSize(8);
                    pdf.setTextColor(110);
                    pdf.text(String(pi) + ' / ' + String(totalPages), pw / 2, ph - 12, { align: 'center' });
                    if (serial) pdf.text(serial, margin, ph - 12);
                }
                var blob = pdf.output('blob');
                var url = URL.createObjectURL(blob);
                var a = h('a');
                a.href = url;
                a.download = (lang() === 'en' ? 'lina-deed-' : 'قائمة-المنقولات-') + new Date().toISOString().slice(0, 10) + '.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
                window.__linaPdfInfo = { size: blob.size, pages: page, type: blob.type };
                return { pages: page, size: blob.size };
            });
    }

    /* ---------------- journey ---------------- */

    routes['journey'] = function (root) {
        var data = window.LINA_JOURNEY;
        root.appendChild(h('h1', '', lang() === 'en' ? 'Honeymoon' : 'شهر العسل'));
        root.appendChild(h('p', 'muted', t('journeySub')));
        if (!data || !data.sections) return;
        if (phaseOf() === 'before') {
            var afterBtn = h('button', 'btn btn-wide', lang() === 'en' ? 'After our wedding' : 'بعد جوازنا ❤️');
            afterBtn.type = 'button';
            afterBtn.addEventListener('click', function () { setPhase('after'); });
            root.appendChild(afterBtn);
            var prep = h('div', 'card stack');
            prep.appendChild(h('h2', '', lang() === 'en' ? 'You are still preparing' : 'لسه بنجهز'));
            prep.appendChild(h('p', 'muted', lang() === 'en'
                ? 'This screen has the after-marriage part too: honeymoon, outings, pregnancy follow-up, delivery hospitals, baby supplies and nurseries. Nothing of that shows until you press the button above.'
                : 'الشاشة دي فيها كمان الجزء اللي بعد الجواز: شهر العسل، خروجات، متابعة حمل، مستشفيات ولادة، مستلزمات بيبي، وحضانات. مفيش حاجة منه بتظهر غير لما تدوس على الزرار اللي فوق.'));
            var prepBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Open my list' : 'افتح قايمتي');
            prepBtn.type = 'button';
            prepBtn.addEventListener('click', function () { go('#/'); });
            prep.appendChild(prepBtn);
            root.appendChild(prep);
            return;
        }
        var backBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Back to preparation' : 'رجّعني للتجهيزات');
        backBtn.type = 'button';
        backBtn.addEventListener('click', function () { setPhase('before'); });
        root.appendChild(backBtn);
        var chips = h('div', 'chips');
        var list = h('div', 'stack');
        chips.style.margin = '12px 0';
        function show(section) {
            Array.prototype.forEach.call(chips.children, function (c) {
                c.className = c.dataset.sec === section.id ? 'chip is-on' : 'chip';
            });
            list.innerHTML = '';
            var myGov = String((S.profile && S.profile.city) || '').trim();
            var nearGovs = myGov ? nearestGovs(myGov, 3) : [];
            var nearGovNames = nearGovs.map(function (n) { return n.name; });
            var items = section.items.slice();
            if (myGov) {
                function rank(it) {
                    var g = cityOf(it);
                    if (g === myGov) return 0;
                    var idx = nearGovNames.indexOf(g);
                    if (idx > -1) return idx + 1;
                    return 9;
                }
                items.sort(function (a, b) { return rank(a) - rank(b); });
                var nearLine = h('p', 'muted', 'الأقرب لمحافظتك (' + myGov + ') فوق' + (nearGovs.length ? '، وبعدها ' + nearGovNames.join(' / ') : ''));
                nearLine.style.fontSize = '12px';
                list.appendChild(nearLine);
            }
            items.forEach(function (item) {
                var card = h('div', 'card stack');
                var head = h('div', 'row row-wrap');
                head.appendChild(h('b', '', item.name));
                if (item.area) head.appendChild(h('span', 'badge', item.area));
                card.appendChild(head);
                renderDesc(card, item);
                var actions = h('div', 'row row-wrap');
                if (item.link) {
                    var a = h('a', 'btn btn-soft btn-sm', t('officialLink'));
                    a.href = item.link;
                    a.target = '_blank';
                    a.rel = 'noopener';
                    actions.appendChild(a);
                }
                var hidePhone = section.id === 'nurseries';
                if (!hidePhone && item.phone) {
                    var call = h('a', 'btn btn-sm', t('call'));
                    call.href = 'tel:' + String(item.phone).replace(/\s/g, '');
                    actions.appendChild(call);
                } else if (!hidePhone) {
                    actions.appendChild(h('span', 'tiny', t('phoneUnknown')));
                }
                card.appendChild(actions);
                list.appendChild(card);
            });
        }
        data.sections.forEach(function (section) {
            var chip = h('button', 'chip', section.title);
            chip.type = 'button';
            chip.dataset.sec = section.id;
            chip.addEventListener('click', function () { show(section); });
            chips.appendChild(chip);
        });
        var first90 = h('div', 'card stack');
        first90.appendChild(h('h2', '', lang() === 'en' ? 'The first 90 days after the wedding' : 'أول 90 يوم بعد الجواز'));
        first90.appendChild(h('p', 'muted', lang() === 'en' ? 'Small steps that are easy to forget once the day is over.' : 'خطوات صغيرة بتتنسي بعد ما اليوم يعدّي.'));
        if (!S.journey) S.journey = {};
        [
            ['home', 'استلام مسكن الزوجية وتجهيزه', 'Pick up the marital home and set it up'],
            ['address', 'تحديث العنوان لو محل الإقامة اتغيّر', 'Update the address if you moved'],
            ['money', 'تحديد طريقة المصاريف الشهرية بينكم', 'Agree how monthly expenses are split'],
            ['budget', 'عمل ميزانية شهرية وبند ادخار', 'Set a monthly budget and a saving line'],
            ['insurance', 'تأمين المسكن ضد الحريق والأخطار المنزلية', 'Home insurance against fire and household risks'],
            ['health', 'ملف طبي للطرفين وتحاليل قبل الحمل', 'A health file for both and pre-pregnancy tests'],
            ['warranty', 'تسجيل ضمانات الأجهزة في التطبيق', 'Record appliance warranties in the app'],
            ['deed', 'توقيع الشهود على نسختي القايمة', 'Get the witnesses to sign both copies of the list'],
            ['review', 'موعد شهري لمراجعة المصاريف', 'A monthly date to review spending']
        ].forEach(function (pair) {
            var rowEl = h('label', 'row');
            var box = h('input');
            box.type = 'checkbox';
            box.checked = !!S.journey[pair[0]];
            box.addEventListener('change', function () {
                S.journey[pair[0]] = box.checked;
                save();
            });
            rowEl.appendChild(box);
            rowEl.appendChild(h('span', '', lang() === 'en' ? pair[2] : pair[1]));
            first90.appendChild(rowEl);
        });
        root.appendChild(first90);

        root.appendChild(chips);
        root.appendChild(list);
        show(data.sections[0]);
    };

    /* ---------------- market ---------------- */


    /* ---------------- merchants (Supabase) ---------------- */

    function sbFetch(path, options) {
        var opts = options || {};
        var session = getSession();
        var headers = {
            'apikey': SUPABASE_KEY,
            'Content-Type': 'application/json'
        };
        if (session && session.token) headers.Authorization = 'Bearer ' + session.token;
        if (opts.headers) for (var k in opts.headers) headers[k] = opts.headers[k];
        return fetch(SUPABASE_URL + '/rest/v1/' + path, {
            method: opts.method || 'GET',
            headers: headers,
            body: opts.body ? JSON.stringify(opts.body) : undefined
        }).then(function (r) {
            var text = r.text();
            return text.then(function (body) {
                var data = null;
                try { data = body ? JSON.parse(body) : null; } catch (e) { data = body; }
                return { ok: r.ok, status: r.status, data: data };
            });
        });
    }

    function myShop() {
        var session = getSession();
        if (!session) return Promise.resolve(null);
        return sbFetch('merchant_shops?owner=eq.' + session.userId + '&select=*,merchant_products(*)')
            .then(function (res) { return res.ok && Array.isArray(res.data) ? res.data[0] || null : null; })
            .catch(function () { return null; });
    }

    function saveShop(fields) {
        var session = getSession();
        if (!session) return Promise.reject(new Error('signin-required'));
        return sbFetch('merchant_shops?on_conflict=owner', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
            body: Object.assign({ owner: session.userId }, fields)
        });
    }

    function addShopProduct(shopId, product) {
        return sbFetch('merchant_products', {
            method: 'POST',
            headers: { Prefer: 'return=representation' },
            body: Object.assign({ shop_id: shopId }, product)
        });
    }

    function updateShopProduct(id, product) {
        return sbFetch('merchant_products?id=eq.' + encodeURIComponent(id), {
            method: 'PATCH',
            headers: { Prefer: 'return=representation' },
            body: product
        });
    }

    function deleteShopProduct(id) {
        return sbFetch('merchant_products?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
    }

    function publicShops() {
        return sbFetch('merchant_shops?published=eq.true&select=*,merchant_products(*)')
            .then(function (res) { return res.ok && Array.isArray(res.data) ? res.data : []; })
            .catch(function () { return []; });
    }

    var SHOP_CATS = [
        { id: 'furniture', ar: 'أثاث وعفش', en: 'Furniture' },
        { id: 'appliances', ar: 'أجهزة منزلية', en: 'Home appliances' },
        { id: 'makeup', ar: 'ميكب ارتيست', en: 'Makeup' },
        { id: 'halls', ar: 'قاعات أفراح', en: 'Wedding halls' },
        { id: 'movers', ar: 'نقل عفش', en: 'Movers' }
    ];

    function shopCatName(id) {
        for (var i = 0; i < SHOP_CATS.length; i++) if (SHOP_CATS[i].id === id) return SHOP_CATS[i][lang()];
        return id;
    }

    function openShopSheet(existing) {
        openSheet(lang() === 'en' ? 'My shop' : 'متجري', function (sheet, close) {
            if (!getSession()) {
                sheet.appendChild(h('p', 'muted', lang() === 'en'
                    ? 'Your shop is tied to your account. Sign in here and the form opens right after.'
                    : 'متجرك مربوط بحسابك. سجّل دخول من هنا والفورم هيفتح على طول.'));
                var sGate = h('button', 'btn btn-wide', lang() === 'en' ? 'Sign in with my email' : 'ادخل بإيميلي');
                sGate.type = 'button';
                sGate.addEventListener('click', function () { close(); try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} render(); });
                sheet.appendChild(sGate);
                return;
            }
            var nameInput = textInput(lang() === 'en' ? 'Shop name' : 'اسم النشاط', 'text', '');
            nameInput.input.value = existing && existing.business_name || (S.profile && S.profile.name) || '';
            var areaInput = textInput(lang() === 'en' ? 'Area' : 'المنطقة', 'text', '');
            areaInput.input.value = existing && existing.area || '';
            var cityInput = govSelect((existing && existing.city) || (S.profile && S.profile.city) || '');
            cityInput.className = 'select';
            var phoneInput = textInput(t('phone'), 'tel', '01xxxxxxxxx');
            phoneInput.input.value = existing && existing.phone || (S.profile && S.profile.phone) || '';
            var catSel = h('select', 'select');
            SHOP_CATS.forEach(function (c) {
                var o = h('option', '', c[lang()]);
                o.value = c.id;
                if (existing && existing.category === c.id) o.selected = true;
                catSel.appendChild(o);
            });
            var pubWrap = h('label', 'row');
            var pubBox = h('input');
            pubBox.type = 'checkbox';
            pubBox.checked = existing ? !!existing.published : true;
            pubWrap.appendChild(pubBox);
            pubWrap.appendChild(h('span', '', lang() === 'en' ? 'Publish my shop' : 'انشر متجري'));
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(catSel ? field(t('category'), catSel) : null);
            sheet.appendChild(areaInput.wrap);
            sheet.appendChild(field(lang() === 'en' ? 'Governorate' : 'المحافظة', cityInput));
            sheet.appendChild(phoneInput.wrap);
            sheet.appendChild(pubWrap);
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var btn = h('button', 'btn btn-wide', t('save'));
            btn.type = 'button';
            btn.addEventListener('click', function () {
                if (!getSession()) { err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.'; return; }
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                var productCount = (existing && (existing.merchant_products || []).length) || 0;
                if (pubBox.checked && productCount < 1) {
                    err.textContent = lang() === 'en'
                        ? 'Add at least one product first, then publish. An empty shop confuses customers.'
                        : 'ضيف منتج واحد على الأقل الأول وبعدها انشر. متجر فاضي بيلخبط العميل.';
                    return;
                }
                btn.disabled = true;
                saveShop({
                    business_name: name,
                    category: catSel.value,
                    area: areaInput.input.value.trim(),
                    city: cityInput.value,
                    phone: phoneInput.input.value.trim(),
                    published: pubBox.checked
                }).then(function (res) {
                    btn.disabled = false;
                    if (!res.ok) { err.textContent = 'مش قادر أحفظ بيانات المتجر دلوقتي. جرّب تاني بعد شوية.'; return; }
                    close();
                    toast(t('saved'));
                    render();
                }, function () {
                    btn.disabled = false;
                    err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.';
                });
            });
            sheet.appendChild(btn);
            if (existing && existing.id) {
                var delBtn = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Delete my shop' : 'امسح متجري');
                delBtn.type = 'button';
                delBtn.style.color = '#c0305f';
                delBtn.style.marginTop = '8px';
                delBtn.addEventListener('click', function () {
                    var ask = lang() === 'en'
                        ? 'Delete the shop and every product in it? This cannot be undone.'
                        : 'تمسح المتجر وكل المنتجات اللي فيه؟ مش هينفع ترجع بعدها.';
                    if (!confirm(ask)) return;
                    delBtn.disabled = true;
                    sbFetch('merchant_shops?id=eq.' + encodeURIComponent(existing.id), { method: 'DELETE' }).then(function (res) {
                        delBtn.disabled = false;
                        if (!res.ok) {
                            err.textContent = lang() === 'en' ? 'Could not delete it now. Try again in a moment.' : 'مش قادر أمسح دلوقتي. جرّب تاني بعد لحظة.';
                            return;
                        }
                        close();
                        toast(lang() === 'en' ? 'Your shop was deleted.' : 'متجرك اتمسح.');
                        render();
                    }, function () {
                        delBtn.disabled = false;
                        err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.';
                    });
                });
                sheet.appendChild(delBtn);
            }
        });
    }

    function openProductForm(shopId, existing) {
        openSheet(existing ? (lang() === 'en' ? 'Edit product' : 'تعديل المنتج') : t('addProduct'), function (sheet, close) {
            var nameInput = textInput(t('productName'), 'text', '');
            var priceInput = textInput(t('price'), 'number', '0');
            var deliveryInput = textInput(t('delivery'), 'number', '0');
            var discountInput = textInput(t('discount') + ' %', 'number', '0');
            if (existing) {
                nameInput.input.value = existing.name || '';
                priceInput.input.value = existing.price || 0;
                deliveryInput.input.value = existing.delivery || 0;
                discountInput.input.value = existing.discount || 0;
            }
            sheet.appendChild(nameInput.wrap);
            var row = h('div', 'row');
            row.appendChild(priceInput.wrap);
            row.appendChild(deliveryInput.wrap);
            sheet.appendChild(row);
            sheet.appendChild(discountInput.wrap);
            var imageUrl = (existing && existing.image_url) || '';
            var pickBtn = h('button', 'btn btn-soft btn-sm', t('images'));
            pickBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                shrinkImage(f, function (dataUrl) {
                    imageUrl = dataUrl;
                    var pv = sheet.querySelector('.lp-prod-preview');
                    if (pv) {
                        pv.innerHTML = '';
                        var t2 = h('img', 'thumb');
                        t2.src = dataUrl;
                        pv.appendChild(t2);
                        pv.appendChild(h('span', 'tiny', f.name));
                    }
                    toast(t('saved'));
                });
            });
            pickBtn.addEventListener('click', function () { fileInput.click(); });
            sheet.appendChild(pickBtn);
            sheet.appendChild(fileInput);
            sheet.appendChild(h('div', 'row lp-prod-preview'));
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('saveProduct'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                saveBtn.disabled = true;
                var payload = {
                    name: name,
                    price: Number(priceInput.input.value) || 0,
                    delivery: Number(deliveryInput.input.value) || 0,
                    discount: Number(discountInput.input.value) || 0,
                    image_url: imageUrl || null
                };
                var job = existing ? updateShopProduct(existing.id, payload) : addShopProduct(shopId, payload);
                job.then(function (res) {
                    saveBtn.disabled = false;
                    if (!res.ok) { err.textContent = 'مش قادر أحفظ بيانات المتجر دلوقتي. جرّب تاني بعد شوية.'; return; }
                    close();
                    toast(t('saved'));
                    render();
                });
            });
            sheet.appendChild(saveBtn);
        });
    }

    routes['market'] = function (root, sub) {
        var subTab = (sub && sub[0]) || '';
        /* حساب مش تاجر بيدخل «متجري»: نوديه على خطوة التحويل مش على السوق */
        if (subTab === 'shop' && roleOf() !== 'merchant') {
            var conv = h('div', 'card stack');
            conv.appendChild(h('h1', '', lang() === 'en' ? 'Sell on Lina' : 'بيع على لينا'));
            conv.appendChild(h('p', 'muted', lang() === 'en'
                ? 'A merchant account gets its own shop: name, section, discount, and your products with photos and prices. Switch your account type and the shop opens right after.'
                : 'حساب التاجر ليه متجره: اسم المحل، القسم، الخصم، ومنتجاتك بالصور والأسعار. غيّر نوع حسابك والمتجر هيفتح على طول.'));
            var convBtn = h('button', 'btn btn-wide', lang() === 'en' ? 'Make my account a merchant account' : 'خلّي حسابي حساب تاجر');
            convBtn.type = 'button';
            convBtn.addEventListener('click', function () {
                setRole('merchant');
                save();
                location.hash = '#/market/shop';
                render();
            });
            conv.appendChild(convBtn);
            root.appendChild(conv);
            return;
        }
        root.appendChild(h('h1', '', lang() === 'en' ? 'Vendors we buy from' : 'تجار نشتري منهم'));
        var phaseCard2 = h('div', 'card stack');
        phaseCard2.appendChild(h('h2', '', lang() === 'en' ? 'My stage' : 'مرحلتي'));
        var hiddenNames = ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || [])
            .filter(function (sec) { return sec.id === 'makeup_artists' || sec.id === 'wedding_halls'; })
            .map(function (sec) { return lang() === 'en' ? sec.title_en : sec.title_ar; })
            .join('، ');
        phaseCard2.appendChild(h('p', 'muted', phaseOf() === 'after'
            ? (lang() === 'en'
                ? 'You are on "Married", so this page shows after-marriage picks and hides ' + hiddenNames + '. Press the button to bring them back.'
                : 'انت على «اتجوزت»، فالصفحة دي بتعرض حاجات ما بعد الجواز، ومخفية دلوقتي: ' + hiddenNames + '. دوس على الزرار لو عايزهم يرجعوا.')
            : (lang() === 'en'
                ? 'You are on "Still preparing", so this page shows wedding prep sections. The after-marriage part is hidden.'
                : 'انت على «لسه بجهز»، فالصفحة دي بتعرض أقسام التجهيز. الجزء اللي بعد الجواز مخفي.')));
        var phaseBtn2 = h('button', 'btn btn-soft btn-sm', phaseOf() === 'after'
            ? (lang() === 'en' ? 'Back to wedding prep' : 'رجّعني للتجهيز')
            : (lang() === 'en' ? 'After our wedding ❤️' : 'بعد جوازنا ❤️'));
        phaseBtn2.type = 'button';
        phaseBtn2.addEventListener('click', function () { setPhase(phaseOf() === 'after' ? 'before' : 'after'); });
        phaseCard2.appendChild(phaseBtn2);
        root.appendChild(phaseCard2);
        var vendors = window.LINA_VENDORS;
        var chips = h('div', 'chips');
        var list = h('div', 'stack');
        list.style.marginTop = '10px';
        chips.style.margin = '10px 0';
        var isMerchant = S.profile && S.profile.accountType === 'merchant';
        var ph = phaseOf();
        var visibleSections = ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || []).filter(function (sec) {
            if (ph === 'after' && (sec.id === 'makeup_artists' || sec.id === 'wedding_halls')) return false;
            return true;
        });
        var myCity = String((S.profile && S.profile.city) || '').trim();
        var cityOn = !!myCity;
        var nearList = cityOn ? nearestGovs(myCity, 2) : [];
        var nearNames = nearList.map(function (n) { return n.name; });
        var activeRender = null;

        function nearLabel() {
            return nearList.map(function (n) { return n.name; }).join(' / ');
        }

        function pick(list) {
            if (!cityOn || !myCity) return { same: list.slice(), near: [] };
            return splitByCity(list, myCity, nearNames);
        }

        function paintChips(activeId) {
            Array.prototype.forEach.call(chips.children, function (c) {
                c.className = c.dataset.sec === activeId ? 'chip is-on' : 'chip';
            });
        }

        function vendorCard(item, section) {
            var card = h('div', 'card stack');
            var head = h('div', 'row row-wrap');
            head.appendChild(h('b', '', item.name));
            var areaText = [item.area, item.city].filter(Boolean).join(' · ');
            if (areaText) head.appendChild(h('span', 'badge', areaText));
            if (item.rating) head.appendChild(h('span', 'badge ok', '★ ' + item.rating + (item.reviews ? ' (' + item.reviews + ')' : '')));
            if (item.phone) {
                var verified = item.phone_source === 'official_website';
                head.appendChild(h('span', 'badge' + (verified ? ' ok' : ''), verified
                    ? (lang() === 'en' ? 'Verified' : 'متحقق')
                    : (lang() === 'en' ? 'Listed' : 'مسجل')));
            }
            card.appendChild(head);
            renderDesc(card, item);
            var actions = h('div', 'row row-wrap');
            if (item.link) {
                var a = h('a', 'btn btn-soft btn-sm', lang() === 'en' ? 'Link' : 'اللينك');
                a.href = item.link;
                a.target = '_blank';
                a.rel = 'noopener';
                actions.appendChild(a);
            }
            if (item.phone) {
                var call = h('a', 'btn btn-sm', t('call'));
                call.href = 'tel:' + String(item.phone).replace(/\s/g, '');
                actions.appendChild(call);
            }
            card.appendChild(actions);
            return card;
        }

        var SECTION_TO_SHOP = {
            makeup_artists: 'makeup',
            wedding_halls: 'halls',
            furniture_movers: 'movers',
            furniture_stores: 'furniture',
            home_appliances: 'appliances'
        };

        function showVendors(section) {
            list.innerHTML = '';
            var shopCat = SECTION_TO_SHOP[section.id];
            if (shopCat) {
                publicShops().then(function (shops) {
                    var pool = shops.filter(function (sh) { return sh.category === shopCat && (sh.merchant_products || []).length; });
                    var picked = pick(pool);
                    var mine = picked.same.concat(picked.near);
                    if (!mine.length) return;
                    var head = h('div', 'cat-title', lang() === 'en' ? 'From Lina merchants' : 'من تجار Lina');
                    list.insertBefore(head, list.firstChild);
                    var nearHead = null;
                    if (picked.near.length && cityOn) {
                        nearHead = h('div', 'cat-title', (lang() === 'en' ? 'Closest to you: ' : 'أقرب لك: ') + nearLabel());
                        nearHead.style.fontSize = '13px';
                        nearHead.style.opacity = '0.85';
                    }
                    picked.same.forEach(function (sh) {
                        var card = h('div', 'card stack');
                        var top = h('div', 'row row-wrap');
                        top.appendChild(h('b', '', sh.business_name));
                        var areaText = [sh.area, sh.city].filter(Boolean).join(' · ');
                        if (areaText) top.appendChild(h('span', 'badge', areaText));
                        top.appendChild(h('span', 'badge ok', lang() === 'en' ? 'Merchant' : 'تاجر'));
                        card.appendChild(top);
                        (sh.merchant_products || []).forEach(function (pr) {
                            var line = h('div', 'row');
                            if (pr.image_url) {
                                var im = h('img', 'thumb');
                                im.src = pr.image_url;
                                line.appendChild(im);
                            }
                            var main = h('div', 'item-main');
                            main.appendChild(h('div', 'item-name', pr.name));
                            var sub = h('div', 'item-sub');
                            var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                            sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                            if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                            if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                            main.appendChild(sub);
                            line.appendChild(main);
                            card.appendChild(line);
                        });
                        var actions = h('div', 'row row-wrap');
                        if (sh.phone) {
                            var call = h('a', 'btn btn-sm', t('call'));
                            call.href = 'tel:' + String(sh.phone).replace(/\s/g, '');
                            actions.appendChild(call);
                        }
                        card.appendChild(actions);
                        list.insertBefore(card, head.nextSibling);
                    });
                    if (nearHead && picked.near.length) {
                        list.appendChild(nearHead);
                        picked.near.forEach(function (sh) {
                            var card = h('div', 'card stack');
                            var top = h('div', 'row row-wrap');
                            top.appendChild(h('b', '', sh.business_name));
                            var areaText = [sh.area, sh.city].filter(Boolean).join(' · ');
                            if (areaText) top.appendChild(h('span', 'badge', areaText));
                            top.appendChild(h('span', 'badge ok', lang() === 'en' ? 'Merchant' : 'تاجر'));
                            card.appendChild(top);
                            (sh.merchant_products || []).forEach(function (pr) {
                                var line = h('div', 'row');
                                if (pr.image_url) {
                                    var im = h('img', 'thumb');
                                    im.src = pr.image_url;
                                    line.appendChild(im);
                                }
                                var main = h('div', 'item-main');
                                main.appendChild(h('div', 'item-name', pr.name));
                                var sub = h('div', 'item-sub');
                                var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                                sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                                main.appendChild(sub);
                                line.appendChild(main);
                                card.appendChild(line);
                            });
                            var acts = h('div', 'row row-wrap');
                            if (sh.phone) {
                                var call = h('a', 'btn btn-sm', t('call'));
                                call.href = 'tel:' + String(sh.phone).replace(/\s/g, '');
                                acts.appendChild(call);
                            }
                            card.appendChild(acts);
                            list.appendChild(card);
                        });
                    }
                });
            }
            var pickedItems = pick(section.items);
            pickedItems.same.forEach(function (item) { list.appendChild(vendorCard(item, section)); });
            if (pickedItems.near.length) {
                var nh = h('div', 'cat-title', (lang() === 'en' ? 'Closest to you: ' : 'أقرب لك: ') + nearLabel());
                nh.style.fontSize = '13px';
                nh.style.opacity = '0.85';
                list.appendChild(nh);
                pickedItems.near.forEach(function (item) { list.appendChild(vendorCard(item, section)); });
            }
            if (!pickedItems.same.length && !pickedItems.near.length && cityOn && myCity) {
                var emptyTxt = lang() === 'en'
                    ? ('Nothing in ' + myCity + ' yet.')
                    : ('لسه مفيش في ' + myCity + ' لسه.');
                if (nearNames.length) {
                    emptyTxt = lang() === 'en'
                        ? ('Nothing in ' + myCity + ' yet, closest to you is ' + nearLabel() + '.')
                        : ('لسه مفيش في ' + myCity + '، أقرب ليك في ' + nearLabel() + '.');
                }
                var empty = h('p', 'muted', emptyTxt);
                list.appendChild(empty);
            }
        }

        function showShop() {
            list.innerHTML = '';
            var loading = h('p', 'muted', lang() === 'en' ? 'Loading your shop…' : 'بنجيب متجرك…');
            list.appendChild(loading);
            myShop().then(function (shop) {
                list.innerHTML = '';
                if (!getSession()) {
                    var gateCard = h('div', 'card stack');
                    gateCard.appendChild(h('h2', '', lang() === 'en' ? 'Sign in first' : 'سجّل دخول الأول'));
                    gateCard.appendChild(h('p', 'muted', lang() === 'en'
                        ? 'Your shop is tied to your account. Sign in and the form opens right after.'
                        : 'متجرك مربوط بحسابك. سجّل دخول وبعدها الفورم هيفتح على طول.'));
                    var goSign = h('button', 'btn btn-wide', lang() === 'en' ? 'Sign in' : 'سجّل دخول');
                    goSign.type = 'button';
                    goSign.addEventListener('click', function () { go('#/settings'); });
                    gateCard.appendChild(goSign);
                    list.appendChild(gateCard);
                    return;
                }
                var card = h('div', 'card stack');
                if (shop) {
                    var head = h('div', 'row row-wrap');
                    head.appendChild(h('b', '', shop.business_name));
                    head.appendChild(h('span', 'badge' + (shop.published ? ' ok' : ''), shop.published
                        ? (lang() === 'en' ? 'Published' : 'منشور')
                        : (lang() === 'en' ? 'Hidden' : 'مخفي')));
                    card.appendChild(head);
                    card.appendChild(h('p', 'muted', [shopCatName(shop.category), shop.area, shop.city, shop.phone].filter(Boolean).join(' · ')));
                    var editBtn = h('button', 'btn btn-soft btn-sm', t('edit'));
                    editBtn.type = 'button';
                    editBtn.addEventListener('click', function () { openShopSheet(shop); });
                    card.appendChild(editBtn);
                    var addBtn = h('button', 'btn btn-sm', t('addProduct'));
                    addBtn.type = 'button';
                    addBtn.addEventListener('click', function () { openProductForm(shop.id); });
                    card.appendChild(addBtn);
                    list.appendChild(card);
                    (shop.merchant_products || []).forEach(function (pr) {
                        var pc = h('div', 'card row');
                        if (pr.image_url) {
                            var im = h('img', 'thumb');
                            im.src = pr.image_url;
                            pc.appendChild(im);
                        }
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', pr.name));
                        var sub = h('div', 'item-sub');
                        var mineFinal = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                        sub.appendChild(h('span', '', money(mineFinal) + ' ' + cur()));
                        if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                        if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                        main.appendChild(sub);
                        pc.appendChild(main);
                        var pacts = h('div', 'row row-wrap');
                        var editP = h('button', 'btn btn-ghost btn-sm', t('edit'));
                        editP.type = 'button';
                        editP.addEventListener('click', function () { openProductForm(shop.id, pr); });
                        pacts.appendChild(editP);
                        var delP = h('button', 'btn btn-ghost btn-sm', t('remove'));
                        delP.type = 'button';
                        delP.addEventListener('click', function () {
                            if (!confirm(lang() === 'en' ? 'Delete this product?' : 'تحذف المنتج ده؟')) return;
                            delP.disabled = true;
                            deleteShopProduct(pr.id).then(function (res) {
                                delP.disabled = false;
                                if (!res.ok) { toast('مش قادر أحذف المنتج دلوقتي. جرّب تاني.'); return; }
                                toast(t('deleted'));
                                render();
                            });
                        });
                        pacts.appendChild(delP);
                        pc.appendChild(pacts);
                        list.appendChild(pc);
                    });
                } else {
                    card.appendChild(h('p', 'muted', lang() === 'en' ? 'Create your shop so customers can see your products.' : 'اعمل متجرك عشان العملاء يشوفوا منتجاتك.'));
                    var createBtn = h('button', 'btn', lang() === 'en' ? 'Create my shop' : 'اعمل متجري');
                    createBtn.type = 'button';
                    createBtn.addEventListener('click', function () { openShopSheet(null); });
                    card.appendChild(createBtn);
                    list.appendChild(card);
                }
            });
        }

        function showPublicShops() {
            list.innerHTML = '';
            var loading = h('p', 'muted', lang() === 'en' ? 'Loading shops…' : 'بنجيب المتاجر…');
            list.appendChild(loading);
            publicShops().then(function (shops) {
                list.innerHTML = '';
                if (!shops.length) {
                    list.appendChild(h('div', 'empty', lang() === 'en' ? 'No published shops yet.' : 'مفيش متاجر منشورة لسه.'));
                    return;
                }
                shops.forEach(function (shop) {
                    var card = h('div', 'card stack');
                    var head = h('div', 'row row-wrap');
                    head.appendChild(h('b', '', shop.business_name));
                    head.appendChild(h('span', 'badge', shopCatName(shop.category)));
                    var areaText = [shop.area, shop.city].filter(Boolean).join(' · ');
                    if (areaText) head.appendChild(h('span', 'badge', areaText));
                    card.appendChild(head);
                    var actions = h('div', 'row row-wrap');
                    if (shop.phone) {
                        var call = h('a', 'btn btn-sm', t('call'));
                        call.href = 'tel:' + String(shop.phone).replace(/\s/g, '');
                        actions.appendChild(call);
                    }
                    card.appendChild(actions);
                    (shop.merchant_products || []).forEach(function (pr) {
                        var line = h('div', 'row');
                        if (pr.image_url) {
                            var im = h('img', 'thumb');
                            im.src = pr.image_url;
                            line.appendChild(im);
                        }
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', pr.name));
                        var sub = h('div', 'item-sub');
                        var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                        sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                        if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                        if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                        main.appendChild(sub);
                        line.appendChild(main);
                        card.appendChild(line);
                    });
                    list.appendChild(card);
                });
            });
        }

        if (isMerchant) {
            var shopChip = h('button', 'chip', lang() === 'en' ? 'My shop' : 'متجري');
            shopChip.type = 'button';
            shopChip.dataset.sec = 'shop';
            activeRender = showShop;
            shopChip.addEventListener('click', function () { activeRender = showShop; paintChips('shop'); showShop(); });
            chips.appendChild(shopChip);
        }
        var shopsChip = h('button', 'chip', lang() === 'en' ? 'Merchant products' : 'منتجات التجار');
        shopsChip.type = 'button';
        shopsChip.dataset.sec = 'shops';
        shopsChip.addEventListener('click', function () { activeRender = showPublicShops; paintChips('shops'); showPublicShops(); });
        chips.appendChild(shopsChip);

        if (visibleSections.length) {
            visibleSections.forEach(function (section) {
                var chip = h('button', 'chip', lang() === 'en' ? section.title_en : section.title_ar);
                chip.type = 'button';
                chip.dataset.sec = section.id;
                chip.addEventListener('click', function () {
                    activeRender = function () { showVendors(section); };
                    paintChips(section.id);
                    showVendors(section);
                });
                chips.appendChild(chip);
            });
        }
        if (myCity) {
            var cityBar = h('div', 'chips');
            cityBar.style.margin = '8px 0 0';
            var mineChip = h('button', 'chip' + (cityOn ? ' is-on' : ''), (lang() === 'en' ? 'My city: ' : 'مدينتي: ') + myCity);
            mineChip.type = 'button';
            var allChip = h('button', 'chip' + (cityOn ? '' : ' is-on'), lang() === 'en' ? 'All governorates' : 'كل المحافظات');
            allChip.type = 'button';
            mineChip.addEventListener('click', function () {
                cityOn = true;
                mineChip.className = 'chip is-on';
                allChip.className = 'chip';
                if (activeRender) activeRender();
            });
            allChip.addEventListener('click', function () {
                cityOn = false;
                mineChip.className = 'chip';
                allChip.className = 'chip is-on';
                if (activeRender) activeRender();
            });
            cityBar.appendChild(mineChip);
            cityBar.appendChild(allChip);
            var citySet = {};
            ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || []).forEach(function (sec) {
                (sec.items || []).forEach(function (it) {
                    var g = cityOf(it);
                    if (g) citySet[g] = true;
                });
            });
            var avail = Object.keys(citySet);
            avail.forEach(function (g) {
                if (g === myCity) return;
                var c = h('button', 'chip', g);
                c.type = 'button';
                c.addEventListener('click', function () {
                    S.profile.city = g;
                    save();
                    toast(lang() === 'en' ? 'Showing ' + g : 'بنعرض لك ' + g);
                    render();
                });
                cityBar.appendChild(c);
            });
            root.appendChild(cityBar);
            if (!citySet[myCity]) {
                var soon = h('p', 'muted', lang() === 'en'
                    ? ('Nothing in ' + myCity + ' yet. Coming soon there.')
                    : ('لسه مفيش تجار في ' + myCity + '. قريبًا إن شاء الله.'));
                soon.style.fontSize = '12px';
                root.appendChild(soon);
            }
        }
        root.appendChild(chips);
        root.appendChild(list);

        if (isMerchant && subTab === 'all') {
            paintChips('shops');
            activeRender = showPublicShops;
            showPublicShops();
        } else if (isMerchant) {
            paintChips('shop');
            activeRender = showShop;
            showShop();
        } else if (visibleSections.length) {
            paintChips(visibleSections[0].id);
            activeRender = function () { showVendors(visibleSections[0]); };
            showVendors(visibleSections[0]);
        } else {
            paintChips('shops');
            activeRender = showPublicShops;
            showPublicShops();
        }
    };

    function openProductSheet() {
        openSheet(t('addProduct'), function (sheet, close) {
            var nameInput = textInput(t('productName'), 'text', '');
            var priceInput = textInput(t('price'), 'number', '0');
            var deliveryInput = textInput(t('delivery'), 'number', '0');
            var discountInput = textInput(t('discount') + ' %', 'number', '0');
            sheet.appendChild(nameInput.wrap);
            var row = h('div', 'row');
            row.appendChild(priceInput.wrap);
            row.appendChild(deliveryInput.wrap);
            sheet.appendChild(row);
            sheet.appendChild(discountInput.wrap);

            var imageData = null;
            var pickBtn = h('button', 'btn btn-soft btn-sm', t('images'));
            pickBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                shrinkImage(f, function (dataUrl) { imageData = dataUrl; toast(t('saved')); });
            });
            pickBtn.addEventListener('click', function () { fileInput.click(); });
            sheet.appendChild(pickBtn);
            sheet.appendChild(fileInput);

            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('saveProduct'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                S.products.push({
                    id: uid(),
                    name: name,
                    price: Number(priceInput.input.value) || 0,
                    delivery: Number(deliveryInput.input.value) || 0,
                    discount: Number(discountInput.input.value) || 0,
                    image: imageData,
                    owner: S.profile.name,
                    at: new Date().toISOString()
                });
                save();
                close();
                toast(t('saved'));
                render();
            });
            sheet.appendChild(saveBtn);
        });
    }

    /* ---------------- feedback (complaints and suggestions) ---------------- */

    function mailFeedback(row) {
        // محاولة إضافية بس: FormSubmit من غير حساب ولا مفتاح. لو فشلت الشكوى بتفضل في الداتابيز واللوحة.
        try {
            var body = new URLSearchParams();
            body.set('_subject', 'Lina: ' + (row.kind === 'suggestion' ? 'اقتراح' : 'شكوى'));
            body.set('_template', 'table');
            body.set('_captcha', 'false');
            body.set('النوع', row.kind === 'suggestion' ? 'اقتراح' : 'شكوى');
            body.set('الرسالة', row.message);
            body.set('الاسم', row.user_name || '');
            body.set('التليفون', row.contact || '');
            body.set('الصفحة', row.page || '');
            body.set('الوقت', row.created_at);
            fetch('https://formsubmit.co/technologybsvi@gmail.com', { method: 'POST', mode: 'no-cors', body: body })
                .catch(function () {});
        } catch (e) { /* ignore */ }
        return Promise.resolve(false);
    }

    function saveFeedback(row) {
        var local = [];
        try { local = JSON.parse(localStorage.getItem('lina.feedbackQueue') || '[]'); } catch (e) { local = []; }
        local.push(row);
        try { localStorage.setItem('lina.feedbackQueue', JSON.stringify(local)); } catch (e) {}
        var payload = {
            kind: row.kind,
            message: row.message,
            contact: row.contact || null,
            user_name: row.user_name || null,
            page: row.page || null,
            user_id: row.user_id || null,
            created_at: row.created_at
        };
        return sbFetch('lina_feedback', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: payload })
            .then(function (res) { return !!res.ok; })
            .catch(function () { return false; })
            .then(function (dbOk) {
                return mailFeedback(row).then(function (mailOk) { return dbOk || mailOk; });
            }).then(function (ok) {
            if (ok) {
                try {
                    var rest = JSON.parse(localStorage.getItem('lina.feedbackQueue') || '[]');
                    rest = rest.filter(function (x) { return x.local_id !== row.local_id; });
                    localStorage.setItem('lina.feedbackQueue', JSON.stringify(rest));
                } catch (e) {}
            }
            return ok;
        });
    }

    routes['about'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'About Lina' : 'عن التطبيق'));
        var c1 = h('div', 'card stack');
        c1.appendChild(h('h2', '', 'Lina · لينا'));
        c1.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Lina keeps the wedding preparation list for both of you in one place: items, prices, invoices, warranties, and the movables list ready to print.'
            : 'لينا بتحفظ قايمة تجهيز الجواز لك ولشريكك في مكان واحد: البنود والأسعار والفواتير والضمانات، وقائمة المنقولات جاهزة للطباعة.'));
        root.appendChild(c1);
        var c2 = h('div', 'card stack');
        c2.appendChild(h('h2', '', lang() === 'en' ? 'Talk to us' : 'كلّمنا'));
        c2.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Any complaint or idea goes straight to us from the feedback page.'
            : 'أي شكوى أو اقتراح بيوصلنا على طول من صفحة الشكاوي والاقتراحات.'));
        var fbBtn2 = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات');
        fbBtn2.type = 'button';
        fbBtn2.addEventListener('click', function () { go('#/feedback'); });
        c2.appendChild(fbBtn2);
        root.appendChild(c2);
    };

    routes['feedback'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Tell us anything that bothers you, or any idea that makes Lina better. We read every message.'
            : 'قولنا أي حاجة مضايقاك، أو أي اقتراح يخلي لينا أحسن. بنقرا كل رسالة.'));

        var kind = 'complaint';
        var seg = h('div', 'seg');
        var pairs = [['complaint', lang() === 'en' ? 'Complaint' : 'شكوى'], ['suggestion', lang() === 'en' ? 'Suggestion' : 'اقتراح']];
        pairs.forEach(function (pair) {
            var b = h('button', kind === pair[0] ? 'is-on' : '', pair[1]);
            b.type = 'button';
            b.addEventListener('click', function () {
                kind = pair[0];
                Array.prototype.forEach.call(seg.children, function (c, i) { c.className = pairs[i][0] === kind ? 'is-on' : ''; });
            });
            seg.appendChild(b);
        });
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', lang() === 'en' ? 'Your message' : 'رسالتك'));
        card.appendChild(seg);
        var area = h('textarea', 'input');
        area.rows = 6;
        area.placeholder = lang() === 'en' ? 'Write it here…' : 'اكتبها هنا…';
        card.appendChild(area);
        var contactIn = textInput(lang() === 'en' ? 'Your phone (optional)' : 'تليفونك (لو تحب)', 'tel', '01xxxxxxxxx');
        contactIn.input.value = (S.profile && S.profile.phone) || '';
        card.appendChild(contactIn.wrap);
        var msg = h('p', 'error', '');
        card.appendChild(msg);
        var send = h('button', 'btn btn-wide', lang() === 'en' ? 'Send' : 'إرسال');
        send.type = 'button';
        send.addEventListener('click', function () {
            msg.textContent = '';
            var text = area.value.trim();
            if (text.length < 4) { msg.textContent = lang() === 'en' ? 'Write a bit more first.' : 'اكتب شوية كلام الأول.'; return; }
            send.disabled = true;
            var session = getSession();
            var row = {
                local_id: 'fb-' + Date.now(),
                kind: kind,
                message: text.slice(0, 4000),
                contact: contactIn.input.value.trim(),
                user_name: (S.profile && S.profile.name) || '',
                page: (location.hash || '#/'),
                created_at: new Date().toISOString(),
                user_id: session ? session.userId : null
            };
            saveFeedback(row).then(function (ok) {
                send.disabled = false;
                if (ok) {
                    area.value = '';
                    toast(lang() === 'en' ? 'We got it. Thank you.' : 'وصلتنا. شكراً ليك.');
                } else {
                    msg.textContent = lang() === 'en'
                        ? 'The message did not go through, but it is saved on your phone. Press send again when the internet is back.'
                        : 'الرسالة ما وصلتش، بس محفوظة على تليفونك. دوس إرسال تاني لما النت يرجع.';
                }
            });
        });
        card.appendChild(send);
        root.appendChild(card);
    };

    /* ---------------- admin ---------------- */

    routes['admin'] = function (root) {
        root.appendChild(h('h1', '', t('admin')));
        var gate = h('div', 'card', lang() === 'en' ? 'Checking permissions...' : 'بنتأكد من الصلاحيات...');
        root.appendChild(gate);
        checkAdmin().then(function (ok) {
            if (!ok) {
                gate.textContent = t('adminOnly');
                return;
            }
            gate.remove();
            renderAdminPanel(root);
        });
    };

    function renderAdminPanel(root) {
        var card = h('div', 'card stack');
        var statsRow = h('div', 'row row-wrap');
        var accKv = h('div', 'kv', lang() === 'en' ? 'Accounts: …' : 'الحسابات: …');
        var shopKv = h('div', 'kv', lang() === 'en' ? 'Shops: …' : 'المتاجر: …');
        var pubKv = h('div', 'kv', lang() === 'en' ? 'Published: …' : 'منشور: …');
        statsRow.appendChild(accKv);
        statsRow.appendChild(shopKv);
        statsRow.appendChild(pubKv);
        card.appendChild(statsRow);
        card.appendChild(h('div', 'kv', t('email') + ': ' + getSession().email));
        card.appendChild(h('div', 'kv', (lang() === 'en' ? 'Panel address: ' : 'لينك اللوحة: ') + '/#/admin'));
        root.appendChild(card);

        var searchWrap = h('div', 'card stack');
        var searchInput = textInput(lang() === 'en' ? 'Search by email' : 'دوّر بالإيميل', 'search', 'name@example.com');
        searchWrap.appendChild(searchInput.wrap);
        root.appendChild(searchWrap);

        var fbOut = h('div', 'stack');
        fbOut.style.marginTop = '12px';
        fbOut.appendChild(h('h2', '', 'الشكاوي والاقتراحات'));
        var fbList = h('div', 'stack');
        fbList.appendChild(h('p', 'muted', 'بنجيب الرسائل…'));
        fbOut.appendChild(fbList);
        root.appendChild(fbOut);
        sbFetch('rpc/lina_feedback_list', { method: 'POST', body: {} }).then(function (res) {
            fbList.innerHTML = '';
            var rows = res.ok && Array.isArray(res.data) ? res.data : [];
            if (!rows.length) { fbList.appendChild(h('p', 'muted', 'مفيش رسائل لسه.')); return; }
            rows.forEach(function (f) {
                var c = h('div', 'card stack');
                var head = h('div', 'row row-wrap');
                head.appendChild(h('b', '', f.kind === 'suggestion' ? 'اقتراح' : 'شكوى'));
                head.appendChild(h('span', 'badge', (f.created_at || '').slice(0, 16).replace('T', ' ')));
                c.appendChild(head);
                c.appendChild(h('p', '', f.message));
                c.appendChild(h('div', 'item-sub', [f.user_name, f.contact, f.page].filter(Boolean).join(' · ')));
                fbList.appendChild(c);
            });
        });

        var out = h('div', 'stack');
        out.style.marginTop = '12px';
        root.appendChild(out);
        out.appendChild(h('p', 'muted', 'بتحميل الحسابات…'));
        fetch(SUPABASE_URL + '/rest/v1/rpc/lina_admin_overview', {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': 'Bearer ' + getSession().token,
                'Content-Type': 'application/json'
            },
            body: '{}'
        }).then(function (r) { return r.json(); }).then(function (data) {
            out.innerHTML = '';
            if (!Array.isArray(data)) {
                accKv.textContent = lang() === 'en' ? 'Accounts: —' : 'الحسابات: —';
                out.appendChild(h('p', 'muted', 'مفيش بيانات متاحة: ' + JSON.stringify(data).slice(0, 140)));
                return;
            }
            accKv.textContent = (lang() === 'en' ? 'Accounts: ' : 'الحسابات: ') + data.length;
            if (!data.length) out.appendChild(h('p', 'muted', 'مفيش حسابات لسه.'));
            function paintUsers(filter) {
                Array.prototype.slice.call(out.querySelectorAll('.admin-user')).forEach(function (n) { n.remove(); });
                var q = String(filter || '').trim().toLowerCase();
                var shown = data.filter(function (u) {
                    if (!q) return true;
                    return (String(u.email || '') + ' ' + String(u.display_name || '')).toLowerCase().indexOf(q) > -1;
                });
                if (!shown.length) {
                    out.appendChild(h('p', 'muted admin-user', 'مفيش حساب بالبحث ده.'));
                    return;
                }
                shown.forEach(function (u) { renderAdminUser(u); });
            }
            searchInput.input.addEventListener('input', function () { paintUsers(searchInput.input.value); });
            function renderAdminUser(u) {
                var row = h('div', 'card row admin-user');
                var main = h('div', 'item-main');
                main.appendChild(h('div', 'item-name', u.display_name || u.email || u.id));
                main.appendChild(h('div', 'item-sub', (u.email || '') + ' · ' + (u.role || 'user') + (u.suspended ? ' · موقوف' : '')));
                var detail = h('div', 'item-sub');
                detail.textContent = 'ID: ' + u.id + (u.created_at ? ' · ' + String(u.created_at).slice(0, 10) : '');
                detail.style.display = 'none';
                main.appendChild(detail);
                var more = h('button', 'btn btn-ghost btn-sm', 'تفاصيل');
                more.type = 'button';
                more.addEventListener('click', function () {
                    detail.style.display = detail.style.display === 'none' ? '' : 'none';
                });
                main.appendChild(more);
                row.appendChild(main);
                var toggle = h('button', 'btn btn-ghost btn-sm', u.suspended ? 'إرجاع' : 'إيقاف');
                toggle.type = 'button';
                toggle.addEventListener('click', function () {
                    var ask = u.suspended
                        ? 'ترجّع حساب ' + (u.email || u.id) + '؟'
                        : 'توقف حساب ' + (u.email || u.id) + '؟ المستخدم مش هيقدر يدخل.';
                    if (!confirm(ask)) return;
                    toggle.disabled = true;
                    sbFetch('rpc/lina_admin_set_suspended', {
                        method: 'POST',
                        body: { p_user: u.id, p_suspended: !u.suspended }
                    }).then(function (res) {
                        toggle.disabled = false;
                        if (res.ok) { toast(t('saved')); render(); }
                        else toast('خطأ: ' + JSON.stringify(res.data).slice(0, 90));
                    });
                });
                row.appendChild(toggle);
                out.appendChild(row);
            }
            paintUsers('');


            var shopsOut = h('div', 'stack');
            shopsOut.style.marginTop = '18px';
            out.appendChild(h('h2', '', 'المتاجر'));
            out.appendChild(shopsOut);
            sbFetch('merchant_shops?select=*,merchant_products(*)&order=created_at.desc')
                .then(function (res) {
                    var shops = res.ok && Array.isArray(res.data) ? res.data : [];
                    var totalProducts = 0;
                    shops.forEach(function (sh) { totalProducts += (sh.merchant_products || []).length; });
                    var publishedCount = shops.filter(function (sh) { return sh.published; }).length;
                    shopKv.textContent = (lang() === 'en' ? 'Shops: ' : 'المتاجر: ') + shops.length + (lang() === 'en' ? ' · products: ' : ' · منتجات: ') + totalProducts;
                    pubKv.textContent = (lang() === 'en' ? 'Published: ' : 'منشور: ') + publishedCount;
                    if (!shops.length) { shopsOut.appendChild(h('p', 'muted', 'مفيش متاجر.')); return; }
                    shops.forEach(function (shop) {
                        var card = h('div', 'card row');
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', shop.business_name));
                        var pCount = (shop.merchant_products || []).length;
                        main.appendChild(h('div', 'item-sub', [shopCatName(shop.category), shop.city, pCount + ' منتج', shop.published ? 'منشور' : 'مخفي'].filter(Boolean).join(' · ')));
                        if (shop.published && pCount === 0) {
                            main.appendChild(h('div', 'item-sub', 'منشور من غير منتجات: يفضل يتخفي لحد ما يضيف منتج.'));
                        }
                        (shop.merchant_products || []).forEach(function (pr) {
                            main.appendChild(h('div', 'item-sub', '• ' + pr.name + ' — ' + money(pr.price)));
                        });
                        card.appendChild(main);
                        var pub = h('button', 'btn btn-ghost btn-sm', shop.published ? 'اخفي' : 'انشر');
                        pub.type = 'button';
                        pub.addEventListener('click', function () {
                            if (!shop.published && pCount === 0) {
                                toast('مينفعش ينشر وهو فاضي: لازم منتج واحد على الأقل.');
                                return;
                            }
                            if (!confirm(shop.published ? 'تخفي متجر ' + shop.business_name + '؟' : 'تنشر متجر ' + shop.business_name + '؟')) return;
                            pub.disabled = true;
                            sbFetch('rpc/lina_admin_set_shop_published', {
                                method: 'POST',
                                body: { p_shop: shop.id, p_published: !shop.published }
                            }).then(function (r2) {
                                pub.disabled = false;
                                if (r2.ok) { toast(t('saved')); render(); }
                                else toast('خطأ: ' + JSON.stringify(r2.data).slice(0, 90));
                            });
                        });
                        card.appendChild(pub);
                        shopsOut.appendChild(card);
                    });
                });
        }).catch(function () {
            out.innerHTML = '';
            out.appendChild(h('p', 'muted', 'مش قادر أوصل للسيرفر.'));
        });
    }

    /* ---------------- install ---------------- */

    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
    });

    function installHintOff() {
        try { return localStorage.getItem('lina.installHint') === 'off'; } catch (e) { return false; }
    }

    function syncInstallFab(app) {
        var old = document.getElementById('installFab');
        if (old) old.parentNode.removeChild(old);
        var path = (location.hash || '#/').replace(/^#/, '');
        if (isStandalone() || installHintOff() || document.body.classList.contains('has-docbar')) return;
        if (path !== '/' && path !== '') return;
        var bar = h('div', 'install-hint');
        bar.id = 'installFab';
        var b = h('button', 'install-hint-btn', lang() === 'en' ? 'Install Lina' : 'ثبّت Lina');
        b.type = 'button';
        b.addEventListener('click', doInstall);
        bar.appendChild(b);
        var close = h('button', 'install-hint-x', '×');
        close.type = 'button';
        close.setAttribute('aria-label', lang() === 'en' ? 'Hide' : 'خبي');
        close.addEventListener('click', function () {
            try { localStorage.setItem('lina.installHint', 'off'); } catch (e) {}
            if (bar.parentNode) bar.parentNode.removeChild(bar);
        });
        bar.appendChild(close);
        var ctl = document.getElementById('topbarCtl');
        if (ctl) ctl.insertBefore(bar, ctl.children[1] || null);
        else {
            var anchor = app.children[1] || null;
            app.insertBefore(bar, anchor);
        }
    }

    window.addEventListener('appinstalled', function () {
        var o = document.getElementById('installFab');
        if (o) o.parentNode.removeChild(o);
    });

    function isStandalone() {
        return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }

    function doInstall() {
        if (isStandalone()) { toast(lang() === 'en' ? 'Already installed' : 'التطبيق متثبت بالفعل'); return; }
        if (deferredPrompt) {
            var p = deferredPrompt;
            deferredPrompt = null;
            p.prompt();
            return;
        }
        var steps = h('div', 'stack');
        var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        var list = isIOS ? [
            lang() === 'en' ? 'Open this link in Safari, not inside another app.' : 'افتح اللينك في سفاري، مش من جوه تطبيق تاني.',
            lang() === 'en' ? 'Tap the Share button at the bottom.' : 'دوس على زرار المشاركة اللي تحت.',
            lang() === 'en' ? 'Choose Add to Home Screen.' : 'اختار «إضافة إلى الشاشة الرئيسية».',
            lang() === 'en' ? 'Tap Add.' : 'دوس «إضافة».'
        ] : [
            lang() === 'en' ? 'Tap the three dots at the top right in Chrome.' : 'دوس على النقط التلاتة فوق على اليمين في كروم.',
            lang() === 'en' ? 'Choose Install app or Add to Home screen.' : 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
            lang() === 'en' ? 'Tap Install.' : 'دوس «تثبيت».'
        ];
        list.forEach(function (text, i) {
            var row = h('div', 'row');
            row.appendChild(h('span', 'badge', money(i + 1)));
            row.appendChild(h('span', '', text));
            steps.appendChild(row);
        });
        openSheet(lang() === 'en' ? 'Install Lina' : 'ثبّت Lina', function (sheet, close) {
            sheet.appendChild(steps);
            var ok = h('button', 'btn btn-wide', t('close'));
            ok.type = 'button';
            ok.addEventListener('click', close);
            sheet.appendChild(ok);
        });
    }

    /* ---------------- الدور: عريس / عروسة ---------------- */

    function phaseOf() {
        return (S.settings && S.settings.phase === 'after') ? 'after' : 'before';
    }

    function setPhase(p) {
        S.settings.phase = p;
        S.settings.phaseManual = true;
        save();
        toast(p === 'after' ? (lang() === 'en' ? 'Now showing the after-marriage journey' : 'بقينا بنعرض رحلة ما بعد الجواز') : (lang() === 'en' ? 'Now showing wedding prep' : 'بقينا بنعرض تجهيزات الجواز'));
        render();
    }

    function phaseSwitch() {
        var wrap = h('div', 'seg');
        [['before', lang() === 'en' ? 'Still preparing' : 'لسه بجهز'], ['after', lang() === 'en' ? 'Married' : 'اتجوزت']].forEach(function (pair) {
            var b = h('button', phaseOf() === pair[0] ? 'is-on' : '', pair[1]);
            b.type = 'button';
            b.addEventListener('click', function () { setPhase(pair[0]); });
            wrap.appendChild(b);
        });
        return wrap;
    }

    function roleOf() {
        var t = S.profile && S.profile.accountType;
        if (t === 'bride' || t === 'merchant' || t === 'groom') return t;
        var pend = S.settings && S.settings.pendingRole;
        if (pend === 'bride' || pend === 'groom' || pend === 'merchant') return pend;
        return '';
    }

    function setRole(role) {
        S.settings.roleChosen = true;
        S.settings.pendingRole = role;
        S.settings.theme = role;
        if (S.profile) S.profile.accountType = role;
        save();
        applyTheme();
    }

    function showRoleGate(onDone) {
        var wrap = h('div', 'rolegate');
        var inner = h('div', 'rg-inner');
        var brand = h('div', 'rg-brand');
        var lg = h('img');
        lg.src = './icons/icon-512.png';
        lg.alt = 'Lina';
        brand.appendChild(lg);
        brand.appendChild(h('span', '', 'Lina'));
        inner.appendChild(brand);
        inner.appendChild(h('h1', 'rg-title', lang() === 'en' ? 'Who are you?' : 'إنت مين؟'));
        inner.appendChild(h('p', 'rg-sub', lang() === 'en'
            ? 'Pick your side so the app opens in your colours from the first second.'
            : 'اختار جانبك عشان التطبيق يفتح بألوانك من أول لحظة.'));

        [['groom', 'rg-groom', lang() === 'en' ? 'Groom' : 'عريس', lang() === 'en' ? 'Black & gold' : 'أسود وذهبي'],
         ['bride', 'rg-bride', lang() === 'en' ? 'Bride' : 'عروسة', lang() === 'en' ? 'Soft rose' : 'وردي هادي']].forEach(function (row) {
            var b = h('button', 'rg-card ' + row[1]);
            b.type = 'button';
            var sw = h('span', 'rg-swatch');
            b.appendChild(sw);
            var txt = h('span');
            txt.appendChild(h('b', '', row[2]));
            txt.appendChild(h('span', 'rg-sub2', row[3]));
            b.appendChild(txt);
            b.addEventListener('click', function () {
                setRole(row[0]);
                wrap.style.opacity = '0';
                wrap.style.transition = 'opacity .28s ease';
                setTimeout(function () { wrap.remove(); if (onDone) onDone(); }, 280);
            });
            inner.appendChild(b);
        });
        inner.appendChild(h('p', 'rg-note', lang() === 'en'
            ? 'You can change this any time from Settings.'
            : 'تقدر تغيّرها في أي وقت من الإعدادات.'));
        wrap.appendChild(inner);
        document.getElementById('overlay-root').appendChild(wrap);
        return wrap;
    }

    /* ---------------- بوابة الدخول: إيميل وباسورد، وبعدها كود على الإيميل ---------------- */

    var CODE_OK_KEY = 'lina.codeok.';

    function codeOkFor(id) {
        try { return localStorage.getItem(CODE_OK_KEY + id) === '1'; } catch (e) { return false; }
    }
    function markCodeOk(id) {
        try { localStorage.setItem(CODE_OK_KEY + id, '1'); } catch (e) { /* ignore */ }
    }
    function clearCodeOk(id) {
        try { localStorage.removeItem(CODE_OK_KEY + id); } catch (e) { /* ignore */ }
    }

    function gateShell(app, sub) {
        app.innerHTML = '';
        var wrap = h('div', 'gate');
        var brand = h('div', 'gate-brand');
        var lg = h('img', 'gate-logo');
        lg.src = './icons/icon-192.png';
        lg.alt = 'Lina';
        brand.appendChild(lg);
        brand.appendChild(h('div', 'gate-name', 'Lina'));
        wrap.appendChild(brand);
        if (sub) wrap.appendChild(h('p', 'gate-sub', sub));
        var card = h('div', 'card stack');
        wrap.appendChild(card);
        app.appendChild(wrap);
        return card;
    }

    function issueCode() {
        return sbFetch('rpc/lina_code_issue', { method: 'POST', body: {} })
            .then(function (res) {
                if (!res.ok) return 'error';
                return String(res.data == null ? '' : res.data).replace(/"/g, '');
            })
            .catch(function () { return 'error'; });
    }

    function askCode() {
        return issueCode().then(function () { render(); });
    }

    /* الدخول بكود 6 أرقام من عندنا: الإرسال والتحقق عبر دالة lina-login على السيرفر
       (الكود بيتولّد في قاعدة البيانات، الإيميل بيخرج من بريفو، والجلسة بتتصدر بمفتاح الخدمة) */
    function loginFn(body) {
        return fetch(SUPABASE_URL + '/functions/v1/lina-login', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); });
    }

    function otpRequest(email) {
        return loginFn({ action: 'send', email: email }).then(function (res) {
            if (res.status === 200 && res.body && res.body.ok) return res.body;
            return { error: 'send-failed' };
        });
    }

    function codeMessage(err) {
        var en = lang() === 'en';
        if (err === 'wrong') return en ? 'That code is not right. Check the numbers in the email.' : 'الكود مش مظبوط. راجع الأرقام اللي في الرسالة.';
        if (err === 'expired') return en ? 'The code expired. Send a new one.' : 'الكود انتهى. ابعت كود جديد.';
        if (err === 'used') return en ? 'This code was used already. Send a new one.' : 'الكود ده اتستخدم قبل كده. ابعت واحد جديد.';
        if (err === 'no-code') return en ? 'Send a code first.' : 'ابعت كود الأول.';
        if (err === 'format') return en ? 'The code is 6 digits.' : 'الكود 6 أرقام.';
        return en ? 'Could not open it. Try again in a moment.' : 'معرفناش نفتح. جرّب تاني بعد لحظة.';
    }

    function renderAuthGate(app) {
        var en = lang() === 'en';
        var card = gateShell(app, en
            ? 'Type your email and we send you a 6-digit code. No password at all.'
            : 'اكتب إيميلك وهنبعتلك كود 6 أرقام. مفيش باسورد خالص.');

        var email = textInput(t('email'), 'email', 'you@example.com');
        email.input.setAttribute('autocomplete', 'email');
        email.input.setAttribute('inputmode', 'email');
        card.appendChild(email.wrap);
        var err = h('p', 'error', '');
        card.appendChild(err);

        var sendBtn = h('button', 'btn btn-wide', en ? 'Send me the code' : 'ابعتلي الكود');
        sendBtn.type = 'button';
        card.appendChild(sendBtn);
        card.appendChild(h('p', 'tiny', en
            ? 'First time? The account is made by itself the first time you type your email. Nothing to fill in.'
            : 'أول مرة؟ الحساب بيتعمل لوحده أول ما تكتب إيميلك. مفيش أي حاجة تملأها.'));

        sendBtn.addEventListener('click', function () {
            err.textContent = '';
            var em = email.input.value.trim();
            if (!em || em.indexOf('@') < 1 || em.indexOf('.') < 0) {
                err.textContent = en ? 'Write your email properly first.' : 'اكتب إيميلك صح الأول.';
                return;
            }
            sendBtn.disabled = true;
            sendBtn.textContent = en ? 'Sending…' : 'بنبعت…';
            otpRequest(em).then(function (data) {
                sendBtn.disabled = false;
                sendBtn.textContent = en ? 'Send me the code' : 'ابعتلي الكود';
                if (data && data.ok) {
                    renderCodeGate(app, { email: em, throttled: !!data.throttled });
                    return;
                }
                err.textContent = en ? 'Could not send the code. Try again in a moment.' : 'معرفناش نبعت الكود. جرّب تاني بعد لحظة.';
            }).catch(function () {
                sendBtn.disabled = false;
                sendBtn.textContent = en ? 'Send me the code' : 'ابعتلي الكود';
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        });
    }

    function renderCodeGate(app, sess) {
        var en = lang() === 'en';
        var emailAddr = (sess && sess.email) || '';
        var card = gateShell(app, (en ? 'We sent a 6-digit code to ' : 'بعتنا كود 6 أرقام على ')
            + emailAddr + (en ? '. Type it to open your list.' : '. اكتبه عشان تفتح قايمتك.'));

        var ci = textInput(en ? 'The 6-digit code' : 'الكود (6 أرقام)', 'text', '123456');
        ci.input.setAttribute('inputmode', 'numeric');
        ci.input.setAttribute('autocomplete', 'one-time-code');
        ci.input.maxLength = 6;
        card.appendChild(ci.wrap);
        var err = h('p', 'error', '');
        card.appendChild(err);

        var okBtn = h('button', 'btn btn-wide', en ? 'Open my list' : 'افتح قايمتي');
        okBtn.type = 'button';
        card.appendChild(okBtn);
        var pasteBtn = h('button', 'btn btn-soft btn-wide', en ? 'Paste the code from the email' : 'الصق الكود من الرسالة');
        pasteBtn.type = 'button';
        card.appendChild(pasteBtn);
        var resend = h('button', 'btn btn-ghost btn-wide', en ? 'Send a new code' : 'ابعت كود جديد');
        resend.type = 'button';
        card.appendChild(resend);
        var out = h('button', 'btn btn-ghost btn-wide', en ? 'Not me - another email' : 'مش أنا — إيميل تاني');
        out.type = 'button';
        card.appendChild(out);
        out.addEventListener('click', function () { renderAuthGate(app); });
        var status = h('p', 'tiny', '');
        card.appendChild(status);

        pasteBtn.addEventListener('click', function () {
            if (!navigator.clipboard || !navigator.clipboard.readText) {
                status.textContent = en ? 'Copy the code and paste it in the box.' : 'انسخ الكود والصقه في الخانة.';
                return;
            }
            navigator.clipboard.readText().then(function (txt) {
                var digits = String(txt || '').replace(/\D/g, '').slice(0, 6);
                if (!digits) { status.textContent = en ? 'Nothing in the clipboard.' : 'مفيش كود في الكليبورد.'; return; }
                ci.input.value = digits;
                status.textContent = '';
            }).catch(function () {
                status.textContent = en ? 'Copy the code and paste it in the box.' : 'انسخ الكود والصقه في الخانة.';
            });
        });

        okBtn.addEventListener('click', function () {
            err.textContent = '';
            var code = String(ci.input.value || '').replace(/\D/g, '');
            if (code.length !== 6) { err.textContent = en ? 'The code is 6 digits.' : 'الكود 6 أرقام.'; return; }
            okBtn.disabled = true;
            loginFn({ action: 'verify', email: emailAddr, code: code })
                .then(function (res) {
                    var session = res.body && res.body.session;
                    if (res.status === 200 && session && session.access_token) {
                        storeSession(session);
                        markCodeOk(session.user && session.user.id ? session.user.id : '');
                        reloadState();
                        return;
                    }
                    err.textContent = codeMessage(res.body && res.body.error);
                })
                .catch(function () { err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر'; })
                .then(function () { okBtn.disabled = false; });
        });

        resend.addEventListener('click', function () {
            resend.disabled = true;
            status.textContent = en ? 'Sending…' : 'بنبعت…';
            otpRequest(emailAddr).then(function (data) {
                status.textContent = (data && data.ok)
                    ? (data.throttled
                        ? (en ? 'A code went out a moment ago. Check your email.' : 'في كود اتبعت قبل لحظة. بص على إيميلك.')
                        : (en ? 'A new code is on its way.' : 'بعتنا كود جديد.'))
                    : (en ? 'Could not send the code.' : 'معرفناش نبعت الكود.');
            }).catch(function () {
                status.textContent = en ? 'Could not send the code.' : 'معرفناش نبعت الكود.';
            }).then(function () { resend.disabled = false; });
        });

        out.addEventListener('click', function () { signOut(); });
    }

    /* ---------------- boot ---------------- */

    var SHARE_PARAM = '';
    try { SHARE_PARAM = (new URLSearchParams(location.search).get('s') || '').trim(); } catch (e) { SHARE_PARAM = ''; }
    if (SHARE_PARAM) {
        renderSharedPage(SHARE_PARAM);
    } else {
        applyTheme();
        render();
        /* القايمة المشتركة: سحب عند الفتح، ومحاولة تانية بعد ما الصفحة تستقر */
        try { syncStart(); } catch (e) { /* ignore */ }
        setTimeout(function () { try { syncStart(); } catch (e) { /* ignore */ } }, 2500);
    }

    (function bootSplash() {
        var splash = document.getElementById('splash');
        var art = document.getElementById('splash-art');
        var hidden = false;
        var hide = function () {
            if (hidden) return;
            hidden = true;
            if (splash) {
                splash.classList.add('is-hidden');
                setTimeout(function () { if (splash.parentNode) splash.remove(); }, 550);
            }
            setTimeout(function () {
                
            }, 260);
        };
        // الصورة مش بتوقف التطبيق: لو اتأخرت أو فشلت بنكمل عادي
        if (art) {
            art.addEventListener('error', hide);
            if (art.complete && art.naturalWidth) { /* loaded already */ }
        }
        setTimeout(hide, 700);
    })();

    if ('serviceWorker' in navigator) {
        var swReloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
            /* نسخة جديدة مسكت الصفحة: نعمل تحديث مرة واحدة بس عشان الصفحة تبقى على آخر بناء */
            if (swReloading) return;
            swReloading = true;
            window.location.reload();
        });
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
                if (!reg) return;
                reg.update().catch(function () {});
                var check = function () { reg.update().catch(function () {}); };
                document.addEventListener('visibilitychange', function () {
                    if (document.visibilityState === 'visible') check();
                });
                window.addEventListener('focus', check);
                window.addEventListener('online', check);
                /* نسخة مفتوحة على الموبايل من غير ما حد يلمسها: بنسأل كل 3 دقايق، ولو فيه بناء جديد بيتنقل لوحده */
                setInterval(check, 3 * 60 * 1000);
            }).catch(function () {});
        });
    }

    /* exported for the later parts of this file */
    window.__lina = {
        S: function () { return S; }, save: save, t: t, lang: lang, catName: catName, CATS: CATS,
        money: money, cur: cur, esc: esc, h: h, svg: svg, ICON: ICON, toast: toast, openSheet: openSheet,
        field: field, textInput: textInput, go: go, render: render, routes: routes, totals: totals,
        uid: uid, isRTL: isRTL, SUPABASE_URL: SUPABASE_URL, SUPABASE_KEY: SUPABASE_KEY,
        ADMIN_EMAIL: ADMIN_EMAIL, TOKEN_KEY: TOKEN_KEY, load: load,
        roleOf: roleOf, setRole: setRole, showRoleGate: showRoleGate,
        invPut: invPut, invGet: invGet, invUpload: invUpload, invSignedUrl: invSignedUrl,
        pushInvoices: pushInvoices, paintInvoice: paintInvoice,
        syncPull: syncPull, syncStart: syncStart, syncLinkId: syncLinkId, syncPushItem: syncPushItem,
        buildDocPdf: buildDocPdf
    };
})();
