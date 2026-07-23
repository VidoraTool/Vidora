/******************************************************************************
 * Vidora
 * Constants
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

/* ==========================================================================
   App
   ========================================================================== */

export const APP = Object.freeze({
    NAME: "Vidora",
    SHORT_NAME: "Vidora",
    VERSION: "1.0.0",
    AUTHOR: "Vidora Team",
    WEBSITE: "https://vidora.app",
    DESCRIPTION: "Free Creator Toolkit for YouTube"
});

/* ==========================================================================
   Storage Keys
   ========================================================================== */

export const STORAGE = Object.freeze({
    SETTINGS: "settings",
    NOTES: "notes",
    FAVORITES: "favorites",
    HISTORY: "history",
    STATISTICS: "statistics",
    DASHBOARD: "dashboard",
    EXPORTS: "exports",
    CACHE: "cache"
});

/* ==========================================================================
   Default Settings
   ========================================================================== */

export const DEFAULT_SETTINGS = Object.freeze({

    theme: "dark",

    language: "en",

    sidebar: true,

    autoAnalyze: true,

    notifications: true,

    animations: true,

    compactMode: false,

    showSeoScore: true,

    showThumbnailAnalysis: true,

    showKeywordAnalysis: true,

    showChannelAnalysis: true,

    showVideoAnalysis: true,

    showNotes: true,

    showDashboard: true

});

/* ==========================================================================
   Themes
   ========================================================================== */

export const THEMES = Object.freeze({
    DARK: "dark",
    LIGHT: "light",
    SYSTEM: "system"
});

/* ==========================================================================
   Languages
   ========================================================================== */

export const LANGUAGES = Object.freeze({
    EN: "en",
    DE: "de"
});

/* ==========================================================================
   Sidebar
   ========================================================================== */

export const SIDEBAR = Object.freeze({
    WIDTH: 380,
    MIN_WIDTH: 320,
    MAX_WIDTH: 500,
    ANIMATION_MS: 250
});

/* ==========================================================================
   Commands
   ========================================================================== */

export const COMMANDS = Object.freeze({
    TOGGLE_SIDEBAR: "toggle-sidebar",
    RUN_ANALYSIS: "run-analysis"
});

/* ==========================================================================
   Messages
   ========================================================================== */

export const MESSAGES = Object.freeze({

    INIT: "init",

    READY: "ready",

    PAGE_CHANGED: "pageChanged",

    RUN_ANALYSIS: "runAnalysis",

    TOGGLE_SIDEBAR: "toggleSidebar",

    OPEN_POPUP: "openPopup",

    SAVE_SETTINGS: "saveSettings",

    LOAD_SETTINGS: "loadSettings",

    SAVE_NOTES: "saveNotes",

    LOAD_NOTES: "loadNotes",

    EXPORT_DATA: "exportData"

});

/* ==========================================================================
   Events
   ========================================================================== */

export const EVENTS = Object.freeze({

    VIDEO_CHANGED: "videoChanged",

    CHANNEL_CHANGED: "channelChanged",

    SETTINGS_CHANGED: "settingsChanged",

    STORAGE_CHANGED: "storageChanged",

    SIDEBAR_OPENED: "sidebarOpened",

    SIDEBAR_CLOSED: "sidebarClosed"

});

/* ==========================================================================
   SEO
   ========================================================================== */

export const SEO = Object.freeze({

    TITLE_MIN: 40,

    TITLE_MAX: 70,

    DESCRIPTION_MIN: 250,

    DESCRIPTION_GOOD: 500,

    TAGS_MIN: 10,

    TAGS_GOOD: 20,

    HASHTAGS_MAX: 3,

    SCORE_MAX: 100

});

/* ==========================================================================
   Cache
   ========================================================================== */

export const CACHE = Object.freeze({

    TTL: 300000,          // 5 Minuten

    MAX_ITEMS: 100

});

/* ==========================================================================
   Export
   ========================================================================== */

export const EXPORT_FORMATS = Object.freeze({

    JSON: "json",

    CSV: "csv",

    MARKDOWN: "md"

});

/* ==========================================================================
   Notification Types
   ========================================================================== */

export const NOTIFICATION_TYPES = Object.freeze({

    INFO: "info",

    SUCCESS: "success",

    WARNING: "warning",

    ERROR: "error"

});

/* ==========================================================================
   Icons
   ========================================================================== */

export const ICONS = Object.freeze({

    APP: "icons/icon128.png",

    SMALL: "icons/icon48.png"

});

/* ==========================================================================
   Colors
   ========================================================================== */

export const COLORS = Object.freeze({

    PRIMARY: "#2563EB",

    SECONDARY: "#7C3AED",

    SUCCESS: "#22C55E",

    WARNING: "#F59E0B",

    ERROR: "#EF4444",

    BACKGROUND: "#0F172A",

    SURFACE: "#1E293B",

    TEXT: "#FFFFFF"

});

/* ==========================================================================
   End of File
   ========================================================================== */