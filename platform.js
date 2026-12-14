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

        var nameField = field(card, 'الاسم', '', 'text', 'اكتب اسمك');
        var phoneField = field(card, 'رقم الموبايل', '', 'tel', '01xxxxxxxxx');
        var partnerField = field(card, 'اسم شريكك أو شريكتك', '(اختياري)', 'text', 'اسم الطرف التاني');
        var dateField = field(card, 'تاريخ الجواز', '(اختياري)', 'date', '');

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
                partnerName: partnerField.input.value.trim(),
                weddingDate: dateField.input.value
            });

            overlay.remove();
            afterProfile(existing ? false : true);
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

        var edit = el('button', 'lp-pill', 'بياناتي');
        edit.type = 'button';
        edit.addEventListener('click', function () {
            var existing = getProfile();
            var form = buildForm(existing);
            document.body.appendChild(form);
        });
        dock.appendChild(edit);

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


    /* ---------- copy cleanup: مفيش كلام عن نسخة تجريبية ---------- */

    var COPY_FIXES = [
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
        var profile = getProfile();
        if (!profile) {
            document.body.appendChild(buildForm(null));
        } else {
            syncProfile(profile);
            buildDock();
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
