/**
 * Mechanica Antiqua — Selector de idioma offline (ES / EN) / Offline language switcher (ES / EN).
 * Predeterminado / Default: Español (es).
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'mechanica-lang';

    function getSavedLang() {
        try {
            var val = localStorage.getItem(STORAGE_KEY);
            if (val === 'es' || val === 'en') {
                return val;
            }
        } catch (e) {
            /* localStorage no disponible / unavailable */
        }
        return 'es';
    }

    function applyLang(lang, persist) {
        var normalized = (lang === 'en') ? 'en' : 'es';
        var root = document.documentElement;
        root.setAttribute('lang', normalized);
        root.setAttribute('data-lang', normalized);

        var nodes = document.querySelectorAll('[data-es][data-en]');
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            var text = el.getAttribute('data-' + normalized);
            if (text !== null) {
                el.textContent = text;
            }
        }

        var placeholders = document.querySelectorAll('[data-placeholder-es][data-placeholder-en]');
        for (var j = 0; j < placeholders.length; j++) {
            var pel = placeholders[j];
            var ph = pel.getAttribute('data-placeholder-' + normalized);
            if (ph !== null) {
                pel.setAttribute('placeholder', ph);
            }
        }

        var arias = document.querySelectorAll('[data-aria-es][data-aria-en]');
        for (var k = 0; k < arias.length; k++) {
            var ael = arias[k];
            var ar = ael.getAttribute('data-aria-' + normalized);
            if (ar !== null) {
                ael.setAttribute('aria-label', ar);
            }
        }

        var buttons = document.querySelectorAll('[data-lang-option]');
        for (var b = 0; b < buttons.length; b++) {
            var btn = buttons[b];
            var active = btn.getAttribute('data-lang-option') === normalized;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        }

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, normalized);
            } catch (e) {
                /* localStorage no disponible / unavailable */
            }
        }

        try {
            window.dispatchEvent(new CustomEvent('mechanica-lang-change', {
                detail: { lang: normalized }
            }));
        } catch (e) {
            /* fallback silencioso */
        }

        return normalized;
    }

    function init() {
        applyLang(getSavedLang(), false);

        var buttons = document.querySelectorAll('[data-lang-option]');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener('click', function () {
                var nextLang = this.getAttribute('data-lang-option');
                applyLang(nextLang, true);
            });
        }

        window.addEventListener('storage', function (e) {
            if (e.key === STORAGE_KEY || e.key === null) {
                applyLang(getSavedLang(), false);
            }
        });
    }

    window.MechanicaLang = {
        getLang: getSavedLang,
        setLang: function (lang) { return applyLang(lang, true); }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
