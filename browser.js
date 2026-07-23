/******************************************************************************
 * Vidora
 * Browser Compatibility Layer
 * Version: 1.0.0
 *
 * Supports:
 * - Firefox
 * - Chrome
 * - Edge
 * - Brave
 * - Opera
 * - Vivaldi
 ******************************************************************************/

"use strict";

/**
 * Returns the native extension API.
 */
const extensionAPI = (() => {

    // Firefox
    if (typeof browser !== "undefined") {
        return browser;
    }

    // Chromium browsers
    if (typeof chrome !== "undefined") {
        return chrome;
    }

    throw new Error("Vidora: No supported browser API found.");

})();

/**
 * Browser information.
 */
const browserInfo = {

    isFirefox: typeof browser !== "undefined",

    isChromium: typeof chrome !== "undefined",

    isChrome:
        typeof chrome !== "undefined" &&
        navigator.userAgent.includes("Chrome") &&
        !navigator.userAgent.includes("Edg") &&
        !navigator.userAgent.includes("OPR"),

    isEdge: navigator.userAgent.includes("Edg"),

    isOpera: navigator.userAgent.includes("OPR"),

    isBrave:
        navigator.userAgent.includes("Chrome") &&
        navigator.brave !== undefined,

    isVivaldi:
        navigator.userAgent.includes("Vivaldi")

};

/**
 * Returns extension version.
 */
function getVersion() {

    return extensionAPI.runtime.getManifest().version;

}

/**
 * Returns extension name.
 */
function getName() {

    return extensionAPI.runtime.getManifest().name;

}

/**
 * Returns extension manifest.
 */
function getManifest() {

    return extensionAPI.runtime.getManifest();

}

/**
 * Runtime ID
 */
function getRuntimeId() {

    return extensionAPI.runtime.id;

}

/**
 * Returns current browser type.
 */
function getBrowserName() {

    if (browserInfo.isFirefox)
        return "Firefox";

    if (browserInfo.isEdge)
        return "Edge";

    if (browserInfo.isOpera)
        return "Opera";

    if (browserInfo.isBrave)
        return "Brave";

    if (browserInfo.isVivaldi)
        return "Vivaldi";

    return "Chrome";

}

/**
 * Simple logger.
 */
function log(...args) {

    console.log("[Vidora]", ...args);

}

function warn(...args) {

    console.warn("[Vidora]", ...args);

}

function error(...args) {

    console.error("[Vidora]", ...args);

}

/**
 * Export
 */
export {

    extensionAPI,

    browserInfo,

    getVersion,

    getName,

    getManifest,

    getRuntimeId,

    getBrowserName,

    log,

    warn,

    error

};