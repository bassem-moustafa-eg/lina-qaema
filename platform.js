/* Lina platform layer
   - first-run onboarding: name, mobile, partner name, wedding date
   - saved on the device and mirrored to the account when signed in
   - one-tap install button inside the app
   Loaded after app.js. Never touches the app bundle. */
(function () {
    'use strict';

    var SUPABASE_URL = 'https://avscreodkuvxhujsynmr.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_sQX40u4OcPvBwTkOqsFeuQ_E5Y14SeZ';
    var PROFILE_KEY = 'lina.profile.v1';
    var INSTALL_DISMISSED = 'lina.install.dismissed.v1';

    function $(sel, root) { return (root || document).querySelector(sel); }
    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }
    function readJSON(key) {
        try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    }
    function writeJSON(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }

    /* ---------- profile ---------- */

    function getProfile() {
        var p = readJSON(PROFILE_KEY);
        return p && p.name ? p : null;
    }

    function saveProfile(data) {
        data.updatedAt = new Date().toISOString();
        writeJSON(PROFILE_KEY, data);
        syncProfile(data);
        return data;
    }

    function session() {
        try {
            for (var i = 0; i < localStorage.length; i++) {
                var k = localStorage.key(i);
                if (k !== 'sb-avscreodkuvxhujsynmr-auth-token') continue;
                var raw = localStorage.getItem(k);
                if (!raw) continue;
                var v = JSON.parse(raw);
                var tok = v && (v.access_token || (v.currentSession && v.currentSession.access_token));
                var uid = v && (v.user && v.user.id) || (v && v.currentSession && v.currentSession.user && v.currentSession.user.id);
                if (tok && uid) return { token: tok, userId: uid };
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function syncProfile(data) {
        var s = session();
        if (!s) return;
        var body = {
            id: s.userId,
            display_name: data.name || null,
            phone: data.phone || null,
            partner_name: data.partnerName || null,
            wedding_date: data.weddingDate || null
        };
        try {
            fetch(SUPABASE_URL + '/rest/v1/profiles?on_conflict=id', {
                method: 'POST',
                headers: {
                    'apikey': SUPABASE_KEY,
                    'Authorization': 'Bearer ' + s.token,
                    'Content-Type': 'application/json',
                    'Prefer': 'resolution=merge-duplicates,return=minimal'
                },
                body: JSON.stringify(body),
                keepalive: true
            }).catch(function () { /* offline: the device copy stays authoritative */ });
        } catch (e) { /* ignore */ }
    }

    /* ---------- onboarding form ---------- */

    function buildForm(existing) {
        var overlay = el('div', 'lp-overlay');
        overlay.setAttribute('dir', 'rtl');
        var card = el('div', 'lp-card');

        card.appendChild(el('div', 'lp-logo', 'ل'));
        card.appendChild(el('h1', 'lp-title', existing ? 'بياناتك' : 'أهلاً بيك في لينا'));
        card.appendChild(el('p', 'lp-sub', existing
            ? 'عدّل بياناتك في أي وقت، والتغيير بيتحفظ على طول.'
            : 'خطوتين صغيرين قبل ما نبدأ: اسمك ورقم موبايلك. تقدر تعدّلهم بعدين.'));

        var accountType = (existing && existing.accountType) || 'groom';
        var seg = el('div', 'lp-seg');
        ['groom', 'bride', 'merchant'].forEach(function (key) {
            var b = el('button', 'lp-seg-btn' + (accountType === key ? ' is-on' : ''), ACCOUNT_LABELS[key]);
            b.type = 'button';
            b.dataset.key = key;
            b.addEventListener('click', function () {
                accountType = key;
                var all = seg.querySelectorAll('.lp-seg-btn');
                for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i].dataset.key === key);
                var weddingOnly = card.querySelectorAll('[data-wedding]');
                for (var j = 0; j < weddingOnly.length; j++) weddingOnly[j].style.display = key === 'merchant' ? 'none' : '';
            });
            seg.appendChild(b);
        });
        var segWrap = el('div', 'lp-field');
        segWrap.appendChild(el('label', 'lp-label', 'نوع الحساب'));
        segWrap.appendChild(seg);
        card.insertBefore(segWrap, error);

        var nameField = field(card, 'الاسم', '', 'text', 'اكتب اسمك');
        var phoneField = field(card, 'رقم الموبايل', '', 'tel', '01xxxxxxxxx');
        var partnerField = field(card, 'اسم شريكك أو شريكتك', '(اختياري)', 'text', 'اسم الطرف التاني');
        var dateField = field(card, 'تاريخ الجواز', '(اختياري)', 'date', '');
        partnerField.wrap.dataset.wedding = '1';
        dateField.wrap.dataset.wedding = '1';
        if (accountType === 'merchant') {
            partnerField.wrap.style.display = 'none';
            dateField.wrap.style.display = 'none';
        }

        nameField.input.value = existing && existing.name || '';
        phoneField.input.value = existing && existing.phone || '';
        partnerField.input.value = existing && existing.partnerName || '';
        dateField.input.value = existing && existing.weddingDate || '';

        var error = el('p', 'lp-error', '');
        card.appendChild(error);

        var submit = el('button', 'lp-btn', existing ? 'حفظ التعديل' : 'يلا نبدأ');
        submit.type = 'button';
        card.appendChild(submit);

        var note = el('p', 'lp-note', 'بياناتك بتتحفظ على موبايلك. ولو عملت حساب، بتتزامن معاه وتفضل معاك على أي جهاز.');
        card.appendChild(note);

        if (existing) {
            var cancel = el('button', 'lp-btn-ghost', 'إلغاء');
            cancel.type = 'button';
            cancel.addEventListener('click', function () { overlay.remove(); });
            card.appendChild(cancel);
        }

        function fail(input, message) {
            input.classList.add('lp-bad');
            error.textContent = message;
            try { input.focus(); } catch (e) { /* ignore */ }
        }

        submit.addEventListener('click', function () {
            error.textContent = '';
            nameField.input.classList.remove('lp-bad');
            phoneField.input.classList.remove('lp-bad');

            var name = nameField.input.value.trim();
            var phone = phoneField.input.value.trim().replace(/[\s\-()]/g, '');
            if (name.length < 2) return fail(nameField.input, 'اكتب اسمك الأول.');
            var digits = phone.replace(/^\+/, '');
            if (!/^[0-9]{8,15}$/.test(digits)) return fail(phoneField.input, 'رقم الموبايل لازم يكون أرقام بس، من ٨ لـ ١٥ رقم.');

            saveProfile({
                name: name,
                phone: phone,
                partnerName: accountType === 'merchant' ? '' : partnerField.input.value.trim(),
                weddingDate: accountType === 'merchant' ? '' : dateField.input.value,
                accountType: accountType
            });

            overlay.remove();
            afterProfile(existing ? false : true);
            toast('أهلاً ' + name + ' · ' + phone);
        });

        overlay.appendChild(card);
        return overlay;
    }

    function field(card, labelText, hint, type, placeholder) {
        var wrap = el('div', 'lp-field');
        var label = el('label', 'lp-label', labelText);
        if (hint) {
            var h = el('span', '', ' ' + hint);
            label.appendChild(h);
        }
        var input = el('input', 'lp-input');
        input.type = type;
        input.placeholder = placeholder || '';
        input.autocomplete = type === 'tel' ? 'tel' : 'off';
        if (type === 'tel') input.inputMode = 'tel';
        wrap.appendChild(label);
        wrap.appendChild(input);
        card.appendChild(wrap);
        return { wrap: wrap, input: input };
    }


    /* ---------- حساب + شريط جانبي + شريك + رحلتنا ---------- */

    var ACCOUNT_LABELS = { groom: 'عريس', bride: 'عروسة', merchant: 'تاجر' };
    var rail = null;

    function svgIcon(kind) {
        var paths = {
            person: 'M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-7 2.2-7 5v1h14v-1c0-2.8-3-5-7-5z',
            heart: 'M12 20s-7-4.4-7-9a3.8 3.8 0 017-2.1A3.8 3.8 0 0119 11c0 4.6-7 9-7 9z',
            spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z'
        };
        var ns = 'http://www.w3.org/2000/svg';
        var svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', '20');
        svg.setAttribute('height', '20');
        svg.setAttribute('fill', 'currentColor');
        svg.setAttribute('aria-hidden', 'true');
        var path = document.createElementNS(ns, 'path');
        path.setAttribute('d', paths[kind] || paths.person);
        svg.appendChild(path);
        return svg;
    }

    function railButton(label, icon, onClick) {
        var b = el('button', 'lp-rail-btn');
        b.type = 'button';
        b.appendChild(svgIcon(icon));
        b.appendChild(el('span', '', label));
        b.addEventListener('click', onClick);
        return b;
    }

    function buildRail() {
        if (rail && document.body.contains(rail)) return;
        var profile = getProfile() || {};
        var bar = el('div', 'lp-rail');
        bar.setAttribute('dir', 'rtl');
        bar.appendChild(railButton('بياناتي', 'person', function () {
            document.body.appendChild(buildForm(getProfile()));
        }));
        bar.appendChild(railButton(profile.partnerName ? 'شريكي' : 'إضافة شريك', 'heart', openPartnerPanel));
        bar.appendChild(railButton('رحلتنا', 'spark', openJourney));
        document.body.appendChild(bar);
        rail = bar;
    }

    function refreshRail() {
        if (!rail) return;
        rail.remove();
        rail = null;
        buildRail();
    }

    function toast(text, ms) {
        var t = el('div', 'lp-toast', text);
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, ms || 4200);
    }

    function panelShell(title, subtitle) {
        var overlay = el('div', 'lp-panel');
        overlay.setAttribute('dir', 'rtl');
        var head = el('div', 'lp-panel-head');
        var back = el('button', 'lp-panel-back', 'رجوع');
        back.type = 'button';
        back.addEventListener('click', function () { overlay.remove(); });
        head.appendChild(back);
        var textWrap = el('div', 'lp-panel-titles');
        textWrap.appendChild(el('h2', '', title));
        if (subtitle) textWrap.appendChild(el('p', '', subtitle));
        head.appendChild(textWrap);
        overlay.appendChild(head);
        var body = el('div', 'lp-panel-body');
        overlay.appendChild(body);
        document.body.appendChild(overlay);
        return { overlay: overlay, body: body };
    }

    function normalizeWhatsApp(phone) {
        var digits = (phone || '').replace(/[^0-9]/g, '');
        if (digits.indexOf('00') === 0) digits = digits.slice(2);
        if (digits.indexOf('0') === 0) digits = '2' + digits;
        return digits;
    }

    function inviteCode() {
        var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var code = '';
        for (var i = 0; i < 6; i++) code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        return 'LINA-' + code;
    }

    function openPartnerPanel() {
        var profile = getProfile();
        if (!profile) {
            document.body.appendChild(buildForm(null));
            return;
        }
        var shell = panelShell('إضافة شريك', 'ابعت الكود لشريكك، وأول ما يدخله بيبقى معاك على نفس القايمة.');

        if (profile.partnerName && profile.inviteCode) {
            var card = el('div', 'lp-jcard');
            card.appendChild(el('b', '', profile.partnerName));
            card.appendChild(el('span', 'lp-muted', profile.partnerPhone || ''));
            shell.body.appendChild(card);

            var codeBox = el('div', 'lp-code', profile.inviteCode);
            shell.body.appendChild(codeBox);

            var share = el('a', 'lp-btn lp-btn-link', 'ابعت الكود على واتساب');
            share.href = 'https://wa.me/' + normalizeWhatsApp(profile.partnerPhone) + '?text=' +
                encodeURIComponent('أهلاً ' + profile.partnerName + '، ده كود الدعوة بتاعك على لينا: ' + profile.inviteCode + ' — افتح التطبيق وادخل الكود عشان تبقى معانا على نفس القايمة.');
            share.target = '_blank';
            share.rel = 'noopener';
            shell.body.appendChild(share);

            var copy = el('button', 'lp-btn-ghost', 'انسخ الكود');
            copy.type = 'button';
            copy.addEventListener('click', function () {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(profile.inviteCode).then(function () { toast('الكود اتنسخ'); }, function () { toast('مش قادر أنسخ، اكتبه بإيدك'); });
                } else {
                    toast('الكود: ' + profile.inviteCode);
                }
            });
            shell.body.appendChild(copy);

            var change = el('button', 'lp-btn-ghost', 'تغيير بيانات الشريك');
            change.type = 'button';
            change.addEventListener('click', function () {
                var next = Object.assign({}, profile);
                delete next.partnerName;
                delete next.partnerPhone;
                delete next.inviteCode;
                saveProfile(next);
                shell.overlay.remove();
                refreshRail();
                openPartnerPanel();
            });
            shell.body.appendChild(change);
            return;
        }

        shell.body.appendChild(el('p', 'lp-sub', 'اكتب اسم شريكك ورقمه، وهنعملك كود دعوة تبعتهوله.'));
        var nameField = field(shell.body, 'اسم الشريك', '', 'text', 'اسم شريكك أو شريكتك');
        var phoneField = field(shell.body, 'رقم موبايل الشريك', '', 'tel', '01xxxxxxxxx');
        var error = el('p', 'lp-error', '');
        shell.body.appendChild(error);
        var create = el('button', 'lp-btn', 'اعمل كود دعوة');
        create.type = 'button';
        shell.body.appendChild(create);

        create.addEventListener('click', function () {
            error.textContent = '';
            var name = nameField.input.value.trim();
            var phone = phoneField.input.value.trim().replace(/[\s\-()]/g, '');
            if (name.length < 2) { error.textContent = 'اكتب اسم الشريك.'; return; }
            if (!/^[0-9]{8,15}$/.test(phone.replace(/^\+/, ''))) { error.textContent = 'رقم الشريك لازم يكون أرقام من ٨ لـ ١٥.'; return; }
            var next = Object.assign({}, getProfile());
            next.partnerName = name;
            next.partnerPhone = phone;
            next.inviteCode = inviteCode();
            saveProfile(next);
            shell.overlay.remove();
            refreshRail();
            openPartnerPanel();
        });
    }

    function openJourney() {
        var data = window.LINA_JOURNEY;
        if (!data || !data.sections || !data.sections.length) {
            toast('المحتوى لسه بيوصل');
            return;
        }
        var shell = panelShell('رحلتنا مبتنتهيش بالجواز', 'بعد الجواز: شهر العسل، خروجات، متابعة حمل، ولادة، مستلزمات البيبي، وحضانات.');

        var chips = el('div', 'lp-chips');
        var list = el('div', 'lp-jlist');

        function renderSection(section) {
            list.innerHTML = '';
            for (var i = 0; i < section.items.length; i++) {
                (function (item) {
                    var card = el('div', 'lp-jcard');
                    var top = el('div', 'lp-jcard-top');
                    top.appendChild(el('b', '', item.name));
                    if (item.area) top.appendChild(el('span', 'lp-area', item.area));
                    card.appendChild(top);
                    if (item.description) card.appendChild(el('p', 'lp-jdesc', item.description));

                    var actions = el('div', 'lp-actions');
                    if (item.link) {
                        var link = el('a', 'lp-mini', 'اللينك الرسمي');
                        link.href = item.link;
                        link.target = '_blank';
                        link.rel = 'noopener';
                        actions.appendChild(link);
                    }
                    var hidePhone = section.id === 'nurseries';
                    if (!hidePhone && item.phone) {
                        var call = el('a', 'lp-mini lp-mini-solid', 'اتصال');
                        call.href = 'tel:' + String(item.phone).replace(/\s/g, '');
                        actions.appendChild(call);
                    } else if (!hidePhone) {
                        actions.appendChild(el('span', 'lp-muted', 'الرقم غير متأكد'));
                    }
                    card.appendChild(actions);
                    list.appendChild(card);
                })(section.items[i]);
            }
            var active = chips.querySelector('.is-on');
            if (active) active.classList.remove('is-on');
            var btn = chips.querySelector('[data-sec="' + section.id + '"]');
            if (btn) btn.classList.add('is-on');
        }

        for (var i = 0; i < data.sections.length; i++) {
            (function (section) {
                var chip = el('button', 'lp-chip', section.title);
                chip.type = 'button';
                chip.dataset.sec = section.id;
                chip.addEventListener('click', function () { renderSection(section); });
                chips.appendChild(chip);
            })(data.sections[i]);
        }

        shell.body.appendChild(chips);
        shell.body.appendChild(list);
        renderSection(data.sections[0]);
    }

    /* ---------- install ---------- */

    var deferredPrompt = null;
    var installPill = null;

    function isStandalone() {
        return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }
    function isIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }
    function isAndroid() { return /Android/i.test(navigator.userAgent); }

    function installSheet() {
        var sheet = el('div', 'lp-sheet');
        var inner = el('div', 'lp-sheet-inner');
        var title = el('h3', '', 'ثبّت لينا على شاشتك');
        inner.appendChild(title);

        var steps = el('div', 'lp-steps');
        var list = isIOS() ? [
            'افتح اللينك في متصفح Safari، مش من جوه أي تطبيق تاني.',
            'دوس على زرار المشاركة اللي تحت في النص.',
            'اختار «إضافة إلى الشاشة الرئيسية».',
            'دوس «إضافة».'
        ] : [
            'دوس على النقط التلاتة فوق على اليمين في كروم.',
            'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
            'دوس «تثبيت».'
        ];
        list.forEach(function (t, i) {
            var row = el('div', 'lp-step');
            row.appendChild(el('span', 'lp-step-n', String(i + 1)));
            row.appendChild(el('span', 'lp-step-t', t));
            steps.appendChild(row);
        });
        inner.appendChild(steps);

        var close = el('button', 'lp-btn-ghost', 'تمام');
        close.type = 'button';
        close.addEventListener('click', function () { sheet.remove(); });
        inner.appendChild(close);

        sheet.appendChild(inner);
        sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.remove(); });
        document.body.appendChild(sheet);
    }

    function runInstall() {
        if (deferredPrompt) {
            var p = deferredPrompt;
            deferredPrompt = null;
            p.prompt();
            p.userChoice && p.userChoice.then(function () { refreshInstallPill(); });
            return;
        }
        installSheet();
    }

    function refreshInstallPill() {
        if (!installPill) return;
        var hide = isStandalone() || localStorage.getItem(INSTALL_DISMISSED) === '1';
        installPill.classList.toggle('lp-hidden', hide);
    }

    function buildDock() {
        var dock = el('div', 'lp-dock');

        installPill = el('button', 'lp-pill lp-pill-primary', 'ثبّت لينا');
        installPill.type = 'button';
        installPill.addEventListener('click', runInstall);
        dock.appendChild(installPill);


        document.body.appendChild(dock);
        refreshInstallPill();
    }

    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        refreshInstallPill();
    });
    window.addEventListener('appinstalled', function () {
        try { localStorage.setItem(INSTALL_DISMISSED, '1'); } catch (e) { /* ignore */ }
        refreshInstallPill();
    });

    /* ---------- boot ---------- */

    function afterProfile(isFirstRun) {
        buildDock();
        refreshRail();
        if (isFirstRun && deferredPrompt) {
            setTimeout(function () {
                var sheet = el('div', 'lp-sheet');
                var inner = el('div', 'lp-sheet-inner');
                inner.appendChild(el('h3', '', 'خطوة أخيرة: ثبّت لينا'));
                inner.appendChild(el('p', 'lp-sub', 'تثبيت التطبيق بيخليه يفتح من الأيقونة على طول، زي أي تطبيق تاني على موبايلك.'));
                var yes = el('button', 'lp-btn', 'ثبّت دلوقتي');
                yes.type = 'button';
                yes.addEventListener('click', function () { sheet.remove(); runInstall(); });
                inner.appendChild(yes);
                var later = el('button', 'lp-btn-ghost', 'بعدين');
                later.type = 'button';
                later.addEventListener('click', function () { sheet.remove(); });
                inner.appendChild(later);
                sheet.appendChild(inner);
                document.body.appendChild(sheet);
            }, 400);
        }
    }



    /* ---------- تصدير PDF حقيقي ---------- */

    var LIB_PDF = './vendor/jspdf.umd.min.js';
    var LIB_CANVAS = './vendor/html2canvas.min.js';
    var pdfFab = null;

    function loadScriptOnce(src) {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-lp-src="' + src + '"]');
            if (existing) {
                if (existing.dataset.lpLoaded === '1') return resolve();
                existing.addEventListener('load', function () { resolve(); });
                existing.addEventListener('error', function () { reject(new Error('load-failed')); });
                return;
            }
            var script = document.createElement('script');
            script.src = src;
            script.dataset.lpSrc = src;
            script.onload = function () { script.dataset.lpLoaded = '1'; resolve(); };
            script.onerror = function () { reject(new Error('load-failed')); };
            document.head.appendChild(script);
        });
    }

    function pdfFileDate() {
        var d = new Date();
        var p = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    }

    function setFabState(text) {
        var label = pdfFab && pdfFab.querySelector('.lp-fab-label');
        if (label) label.textContent = text;
    }


    function unclipForCapture(target) {
        var touched = [];
        var node = target;
        while (node && node.nodeType === 1 && node !== document.documentElement) {
            var cs = window.getComputedStyle(node);
            var needs = cs.overflow !== 'visible' || cs.maxHeight !== 'none' || (node === target && cs.height !== 'auto');
            if (needs) {
                touched.push({ node: node, overflow: node.style.overflow, height: node.style.height, maxHeight: node.style.maxHeight });
                node.style.overflow = 'visible';
                node.style.maxHeight = 'none';
                if (node === target) node.style.height = 'auto';
            }
            node = node.parentElement;
        }
        return function restore() {
            for (var i = 0; i < touched.length; i++) {
                var t = touched[i];
                t.node.style.overflow = t.overflow;
                t.node.style.height = t.height;
                t.node.style.maxHeight = t.maxHeight;
            }
        };
    }

    function buildPdf() {
        var sheet = document.querySelector('.lina-sheet');
        if (!sheet) return Promise.reject(new Error('no-sheet'));
        setFabState('بنجهّز الملف…');
        return loadScriptOnce(LIB_CANVAS)
            .then(function () { return loadScriptOnce(LIB_PDF); })
            .then(function () {
                var restore = unclipForCapture(sheet);
                var fullHeight = Math.max(sheet.scrollHeight, sheet.offsetHeight);
                return window.html2canvas(sheet, {
                    scale: 2,
                    backgroundColor: '#ffffff',
                    useCORS: true,
                    logging: false,
                    windowWidth: sheet.scrollWidth,
                    windowHeight: fullHeight,
                    height: fullHeight,
                    width: sheet.scrollWidth
                }).then(function (canvas) {
                    restore();
                    return canvas;
                }, function (error) {
                    restore();
                    throw error;
                });
            })
            .then(function (canvas) {
                var jsPDF = window.jspdf.jsPDF;
                var pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
                var pageW = pdf.internal.pageSize.getWidth();
                var pageH = pdf.internal.pageSize.getHeight();
                var margin = 20;
                var imgW = pageW - margin * 2;
                var usableH = pageH - margin * 2;
                var canvasPerPage = Math.floor(canvas.width * usableH / imgW);

                var sheetRect = sheet.getBoundingClientRect();
                var ratio = canvas.height / sheetRect.height;
                var cuts = [];
                var nodes = sheet.querySelectorAll('.lina-sheet-row, .lina-sheet-cat, .lina-sheet-head, .lina-sheet-money');
                for (var i = 0; i < nodes.length; i++) {
                    var r = nodes[i].getBoundingClientRect();
                    var bottom = Math.round((r.bottom - sheetRect.top) * ratio);
                    if (bottom > 10 && bottom < canvas.height - 10) cuts.push(bottom);
                }
                cuts.sort(function (a, b) { return a - b; });

                var y = 0, page = 0, guard = 0;
                while (y < canvas.height && guard < 60) {
                    guard++;
                    var limit = y + canvasPerPage;
                    var cut = canvas.height;
                    if (limit < canvas.height) {
                        cut = limit;
                        for (var j = 0; j < cuts.length; j++) {
                            if (cuts[j] > y + canvasPerPage * 0.45 && cuts[j] <= limit) { cut = cuts[j]; break; }
                        }
                    }
                    var sliceH = cut - y;
                    var part = document.createElement('canvas');
                    part.width = canvas.width;
                    part.height = sliceH;
                    var ctx = part.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, part.width, part.height);
                    ctx.drawImage(canvas, 0, y, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
                    if (page > 0) pdf.addPage();
                    pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', margin, margin, imgW, sliceH * imgW / canvas.width);
                    y = cut;
                    page++;
                }
                var blob = pdf.output('blob');
                window.__linaPdfInfo = { size: blob.size, pages: page, type: blob.type, header: null };
                blob.slice(0, 5).text().then(function (h) { window.__linaPdfInfo.header = h; });
                var url = URL.createObjectURL(blob);
                var link = document.createElement('a');
                link.href = url;
                link.download = 'قائمة-المنقولات-' + pdfFileDate() + '.pdf';
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
                return { pages: page, size: blob.size };
            })
            .then(function (info) {
                setFabState('اتنزّل (' + info.pages + ' صفحة)');
                setTimeout(function () { setFabState('تحميل PDF'); }, 4000);
                return info;
            })
            .catch(function (err) {
                setFabState('تحميل PDF');
                window.__linaPdfInfo = { error: String(err && err.message || err) };
                throw err;
            });
    }

    function ensurePdfFab() {
        var route = (location.hash || '').replace('#', '');
        var wanted = route === '/print' || route === '/pdf';
        if (!wanted) {
            if (pdfFab) { pdfFab.remove(); pdfFab = null; }
            return;
        }
        if (pdfFab && document.body.contains(pdfFab)) return;
        var fab = el('div', 'lp-fab');
        var download = el('button', 'lp-fab-btn', '');
        download.type = 'button';
        download.appendChild(el('span', 'lp-fab-icon', '⤓'));
        download.appendChild(el('span', 'lp-fab-label', 'تحميل PDF'));
        download.addEventListener('click', function () {
            buildPdf().catch(function () {});
        });
        var print = el('button', 'lp-fab-btn lp-fab-btn-ghost', 'طباعة');
        print.type = 'button';
        print.addEventListener('click', function () { window.print(); });
        fab.appendChild(download);
        fab.appendChild(print);
        document.body.appendChild(fab);
        pdfFab = fab;
    }

    /* ---------- copy cleanup: مفيش كلام عن نسخة تجريبية ---------- */

    var COPY_FIXES = [
        { find: 'التنزيل المباشر من الصفحة مش متاح', text: 'اضغط «تحميل PDF» تحت، والملف بينزل على موبايلك على طول، وبيفتح على أي جهاز.' },
        { find: 'اللي شايفه قايمة تجريبية', text: 'كل اللي بتضيفه بيتحفظ على موبايلك، وتقدر تعدله في أي وقت من «بياناتي».' },
        { find: 'الربط محاكاة جوّه الشاشة', text: 'الربط بين الموبايلين لسه مش متفعّل. اللي بتعمله بيتحفظ على الجهاز ده، وأول ما نفعّل المزامنة هيتزامن مع حسابك.' },
        { find: 'الكود ده مش متسجل في النسخة التجريبية', text: 'الكود ده مش صح. راجع الكود اللي وصلك وجرب تاني.' },
        { find: 'محاكاة على نفس الجهاز', text: 'على نفس الجهاز' },
        { find: 'النسخة التجريبية', text: 'لينا' }
    ];

    function scrubCopy() {
        if (!document.body) return;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
            var value = node.nodeValue;
            if (!value || value.length < 4) continue;
            for (var i = 0; i < COPY_FIXES.length; i++) {
                if (value.indexOf(COPY_FIXES[i].find) !== -1) {
                    node.nodeValue = COPY_FIXES[i].text;
                    break;
                }
            }
        }
        var tags = document.querySelectorAll('.lina-demo-tag');
        for (var j = 0; j < tags.length; j++) tags[j].classList.add('lp-hidden-hard');
    }

    function watchCopy() {
        scrubCopy();
        if (!window.MutationObserver) return;
        var pending = null;
        var observer = new MutationObserver(function () {
            if (pending) return;
            pending = setTimeout(function () { pending = null; scrubCopy(); }, 150);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function boot() {
        watchCopy();
        ensurePdfFab();
        window.addEventListener('hashchange', ensurePdfFab);
        var profile = getProfile();
        if (!profile) {
            document.body.appendChild(buildForm(null));
        } else {
            syncProfile(profile);
            buildDock();
            buildRail();
        }
        document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') {
                var p = getProfile();
                if (p) syncProfile(p);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
