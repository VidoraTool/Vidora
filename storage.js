/******************************************************************************
 * Vidora
 * Storage Manager
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import { extensionAPI } from "./browser.js";
import {
    STORAGE,
    DEFAULT_SETTINGS
} from "./constants.js";

import logger from "./logger.js";


/* ==========================================================================
   Storage Manager
   ========================================================================== */

class StorageManager {


    /**
     * Generic GET
     */
    async get(key) {

        try {

            const result = await extensionAPI.storage.local.get(key);

            return result[key] ?? null;

        } catch (error) {

            logger.error(
                "Storage GET failed:",
                key,
                error
            );

            return null;

        }

    }


    /**
     * Generic SET
     */
    async set(key, value) {

        try {

            await extensionAPI.storage.local.set({

                [key]: value

            });

            return true;


        } catch (error) {

            logger.error(
                "Storage SET failed:",
                key,
                error
            );

            return false;

        }

    }


    /**
     * Remove key
     */
    async remove(key) {

        try {

            await extensionAPI.storage.local.remove(key);

            return true;


        } catch (error) {

            logger.error(
                "Storage REMOVE failed:",
                key,
                error
            );

            return false;

        }

    }


    /**
     * Clear everything
     */
    async clear() {

        try {

            await extensionAPI.storage.local.clear();

            return true;


        } catch (error) {

            logger.error(
                "Storage CLEAR failed:",
                error
            );

            return false;

        }

    }


    /* ======================================================================
       Settings
       ====================================================================== */


    async getSettings() {

        const settings = await this.get(
            STORAGE.SETTINGS
        );


        if (!settings) {

            await this.saveSettings(
                DEFAULT_SETTINGS
            );

            return DEFAULT_SETTINGS;

        }


        return {

            ...DEFAULT_SETTINGS,
            ...settings

        };

    }



    async saveSettings(settings) {

        return await this.set(
            STORAGE.SETTINGS,
            settings
        );

    }



    /* ======================================================================
       Notes
       ====================================================================== */


    async getNotes() {

        return await this.get(
            STORAGE.NOTES
        ) || {};

    }



    async saveNotes(notes) {

        return await this.set(
            STORAGE.NOTES,
            notes
        );

    }



    async saveNote(videoId, note) {

        const notes =
            await this.getNotes();


        notes[videoId] = {

            text: note,

            updated:
                Date.now()

        };


        return await this.saveNotes(notes);

    }



    async deleteNote(videoId) {

        const notes =
            await this.getNotes();


        delete notes[videoId];


        return await this.saveNotes(notes);

    }



    /* ======================================================================
       Favorites
       ====================================================================== */


    async getFavorites() {

        return await this.get(
            STORAGE.FAVORITES
        ) || [];

    }



    async addFavorite(video) {

        const favorites =
            await this.getFavorites();


        favorites.push(video);


        return await this.set(
            STORAGE.FAVORITES,
            favorites
        );

    }



    async removeFavorite(videoId) {

        const favorites =
            await this.getFavorites();


        const filtered =
            favorites.filter(
                item =>
                    item.id !== videoId
            );


        return await this.set(
            STORAGE.FAVORITES,
            filtered
        );

    }



    /* ======================================================================
       History
       ====================================================================== */


    async getHistory() {

        return await this.get(
            STORAGE.HISTORY
        ) || [];

    }



    async addHistory(entry) {

        const history =
            await this.getHistory();


        history.unshift({

            ...entry,

            timestamp:
                Date.now()

        });


        return await this.set(
            STORAGE.HISTORY,
            history
        );

    }



    async clearHistory() {

        return await this.set(
            STORAGE.HISTORY,
            []
        );

    }



    /* ======================================================================
       Statistics
       ====================================================================== */


    async getStatistics() {

        return await this.get(
            STORAGE.STATISTICS
        ) || {

            analyzedVideos: 0,

            exports: 0,

            sidebarOpened: 0

        };

    }



    async updateStatistics(data) {

        const stats =
            await this.getStatistics();


        return await this.set(
            STORAGE.STATISTICS,
            {

                ...stats,
                ...data

            }
        );

    }



    /* ======================================================================
       Cache
       ====================================================================== */


    async getCache() {

        return await this.get(
            STORAGE.CACHE
        ) || {};

    }



    async saveCache(cache) {

        return await this.set(
            STORAGE.CACHE,
            cache
        );

    }



    async clearCache() {

        return await this.set(
            STORAGE.CACHE,
            {}
        );

    }


}


/* ==========================================================================
   Singleton
   ========================================================================== */

export const storage = new StorageManager();


export default storage;