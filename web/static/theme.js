/**
 * Mechanica Antiqua — Selector de tema visual (Claro / Oscuro / Sistema) / Visual theme switcher (Light / Dark / System).
 * Predeterminado / Default: Sistema / System (prefers-color-scheme).
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'mechanica-theme';
    var mediaQuery = window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    function getSavedMode() {
        try {
            var val = localStorage.getItem(STORAGE_KEY);
            if (val === 'light' || val === 'dark' || val === 'system') {
                return val;
            }
        } catch (e) {
            /* localStorage no disponible */
        }
        return 'system';
    }

    function resolveTheme(mode) {
        if (mode === 'light' || mode === 'dark') {
            return mode;
        }
        return mediaQuery && mediaQuery.matches ? 'dark' : 'light';
    }

    function syncButtons(mode) {
        var buttons = document.querySelectorAll('[data-theme-option]');
        for (var i = 0; i < buttons.length; i++) {
            var btn = buttons[i];
            var active = btn.getAttribute('data-theme-option') === mode;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        }
    }

    function notifyChange(mode, resolved) {
        try {
            window.dispatchEvent(new CustomEvent('mechanica-theme-change', {
                detail: { mode: mode, theme: resolved }
            }));
        } catch (e) {
            /* fallback silencioso */
        }
    }

    function applyTheme(mode, persist) {
        var normalized = (mode === 'light' || mode === 'dark' || mode === 'system') ? mode : 'system';
        var resolved = resolveTheme(normalized);
        var root = document.documentElement;
        root.setAttribute('data-theme-mode', normalized);
        root.setAttribute('data-theme', resolved);
        root.style.colorScheme = resolved;

        if (persist) {
            try {
                if (normalized === 'system') {
                    localStorage.removeItem(STORAGE_KEY);
                } else {
                    localStorage.setItem(STORAGE_KEY, normalized);
                }
            } catch (e) {
                /* localStorage no disponible */
            }
        }

        syncButtons(normalized);
        notifyChange(normalized, resolved);
        return resolved;
    }

    function init() {
        var mode = getSavedMode();
        applyTheme(mode, false);

        var buttons = document.querySelectorAll('[data-theme-option]');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener('click', function () {
                var nextMode = this.getAttribute('data-theme-option');
                applyTheme(nextMode, true);
            });
        }

        if (mediaQuery) {
            var onMediaChange = function () {
                if (getSavedMode() === 'system') {
                    applyTheme('system', false);
                }
            };
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', onMediaChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(onMediaChange);
            }
        }

        window.addEventListener('storage', function (e) {
            if (e.key === STORAGE_KEY || e.key === null) {
                applyTheme(getSavedMode(), false);
            }
        });
    }

    window.MechanicaTheme = {
        getMode: getSavedMode,
        getResolvedTheme: function () { return resolveTheme(getSavedMode()); },
        setMode: function (mode) { return applyTheme(mode, true); }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
