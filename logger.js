/******************************************************************************
 * Vidora
 * Logger
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import { APP } from "./constants.js";

/* ==========================================================================
   Log Levels
   ========================================================================== */

export const LOG_LEVEL = Object.freeze({
    NONE: 0,
    ERROR: 1,
    WARN: 2,
    INFO: 3,
    DEBUG: 4
});

/* ==========================================================================
   Logger Class
   ========================================================================== */

class Logger {

    constructor() {

        this.level = LOG_LEVEL.DEBUG;

        this.prefix = `[${APP.NAME}]`;

    }

    /**
     * Change log level
     */
    setLevel(level) {

        this.level = level;

    }

    /**
     * Current timestamp
     */
    timestamp() {

        return new Date().toISOString();

    }

    /**
     * Internal formatter
     */
    format(type, args) {

        return [
            `${this.prefix}`,
            `[${type}]`,
            `[${this.timestamp()}]`,
            ...args
        ];

    }

    /**
     * Debug
     */
    debug(...args) {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.debug(...this.format("DEBUG", args));

    }

    /**
     * Info
     */
    info(...args) {

        if (this.level < LOG_LEVEL.INFO)
            return;

        console.info(...this.format("INFO", args));

    }

    /**
     * Warning
     */
    warn(...args) {

        if (this.level < LOG_LEVEL.WARN)
            return;

        console.warn(...this.format("WARN", args));

    }

    /**
     * Error
     */
    error(...args) {

        if (this.level < LOG_LEVEL.ERROR)
            return;

        console.error(...this.format("ERROR", args));

    }

    /**
     * Table
     */
    table(data) {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.table(data);

    }

    /**
     * Group
     */
    group(title) {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.group(`${this.prefix} ${title}`);

    }

    /**
     * End Group
     */
    groupEnd() {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.groupEnd();

    }

    /**
     * Timer Start
     */
    time(label) {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.time(`${this.prefix} ${label}`);

    }

    /**
     * Timer End
     */
    timeEnd(label) {

        if (this.level < LOG_LEVEL.DEBUG)
            return;

        console.timeEnd(`${this.prefix} ${label}`);

    }

    /**
     * Clear Console
     */
    clear() {

        console.clear();

    }

}

/* ==========================================================================
   Singleton
   ========================================================================== */

export const logger = new Logger();

/* ==========================================================================
   Default Export
   ========================================================================== */

export default logger;