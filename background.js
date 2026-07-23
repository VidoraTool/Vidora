/******************************************************************************
 * Vidora
 * Background Service Worker
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import {
    extensionAPI,
    getVersion,
    getBrowserName
} from "./browser.js";

import {
    APP,
    STORAGE,
    COMMANDS,
    MESSAGES,
    EVENTS,
    ICONS,
    DEFAULT_SETTINGS
} from "./constants.js";

import logger from "./logger.js";

import storage from "./storage.js";

import events from "./events.js";


/* ==========================================================================
   Startup
   ========================================================================== */

logger.info(
    `${APP.NAME} background started`
);


logger.info(
    "Browser:",
    getBrowserName()
);


logger.info(
    "Version:",
    getVersion()
);



/* ==========================================================================
   Installation
   ========================================================================== */

extensionAPI.runtime.onInstalled.addListener(
    async (details) => {


        logger.info(
            "Extension installed:",
            details.reason
        );


        if (details.reason === "install") {


            await storage.saveSettings(
                DEFAULT_SETTINGS
            );


            await storage.set(
                STORAGE.STATISTICS,
                {
                    analyzedVideos: 0,
                    exports: 0,
                    sidebarOpened: 0
                }
            );


            createContextMenu();


            await notify(
                "Welcome to Vidora!"
            );


        }


        if (details.reason === "update") {


            logger.info(
                "Updated from:",
                details.previousVersion
            );


        }


    }
);



/* ==========================================================================
   Startup Event
   ========================================================================== */

extensionAPI.runtime.onStartup.addListener(
    () => {

        logger.info(
            "Browser startup"
        );

        events.emit(
            EVENTS.READY
        );

    }
);



/* ==========================================================================
   Context Menu
   ========================================================================== */

function createContextMenu() {


    extensionAPI.contextMenus.removeAll()
    .then(() => {


        extensionAPI.contextMenus.create({

            id: "vidora-analyze",

            title:
                "Analyze with Vidora",

            contexts:
                [
                    "page"
                ],

            documentUrlPatterns:
                [
                    "*://*.youtube.com/*"
                ]

        });


    });


}



extensionAPI.contextMenus.onClicked.addListener(
    async (info, tab) => {


        if (
            info.menuItemId !== "vidora-analyze"
        )
            return;


        if (!tab?.id)
            return;


        sendToTab(
            tab.id,
            {
                action:
                    MESSAGES.RUN_ANALYSIS
            }
        );


    }
);



/* ==========================================================================
   Commands
   ========================================================================== */

extensionAPI.commands.onCommand.addListener(
    async (command) => {


        logger.debug(
            "Command:",
            command
        );


        const tabs =
            await extensionAPI.tabs.query({

                active: true,

                currentWindow: true

            });


        if (!tabs.length)
            return;


        const tab =
            tabs[0];



        switch(command) {


            case COMMANDS.TOGGLE_SIDEBAR:


                sendToTab(
                    tab.id,
                    {
                        action:
                            MESSAGES.TOGGLE_SIDEBAR
                    }
                );

                break;



            case COMMANDS.RUN_ANALYSIS:


                sendToTab(
                    tab.id,
                    {
                        action:
                            MESSAGES.RUN_ANALYSIS
                    }
                );

                break;


        }


    }
);



/* ==========================================================================
   Messages
   ========================================================================== */

extensionAPI.runtime.onMessage
.addListener(
    async (
        message,
        sender
    ) => {


        logger.debug(
            "Message received:",
            message
        );



        switch(
            message.action
        ) {



            case MESSAGES.INIT:


                return {

                    success:true,

                    version:
                        getVersion()

                };





            case MESSAGES.SAVE_SETTINGS:


                await storage.saveSettings(
                    message.data
                );


                events.emit(
                    EVENTS.SETTINGS_CHANGED,
                    message.data
                );


                return {
                    success:true
                };





            case MESSAGES.LOAD_SETTINGS:


                return await storage.getSettings();





            case MESSAGES.SAVE_NOTES:


                return await storage.saveNote(

                    message.videoId,

                    message.note

                );





            case MESSAGES.LOAD_NOTES:


                const notes =
                    await storage.getNotes();


                return notes[
                    message.videoId
                ] || null;





            case MESSAGES.EXPORT_DATA:


                return {

                    settings:
                        await storage.getSettings(),

                    statistics:
                        await storage.getStatistics()

                };





            case "NOTIFY":


                await notify(
                    message.text
                );


                return {
                    success:true
                };




            default:

                logger.warn(
                    "Unknown message:",
                    message.action
                );


                return {

                    success:false

                };


        }


    }
);



/* ==========================================================================
   Tab Updates
   ========================================================================== */

extensionAPI.tabs.onUpdated
.addListener(
    (
        tabId,
        changeInfo,
        tab
    ) => {


        if (
            changeInfo.status !== "complete"
        )
            return;



        if (
            !tab.url?.includes("youtube.com")
        )
            return;



        sendToTab(
            tabId,
            {
                action:
                    MESSAGES.PAGE_CHANGED
            }
        );


    }
);



/* ==========================================================================
   Helper Functions
   ========================================================================== */


async function sendToTab(
    tabId,
    message
) {


    try {


        return await extensionAPI.tabs.sendMessage(
            tabId,
            message
        );


    }
    catch(error) {


        logger.debug(
            "Tab not ready:",
            error.message
        );


    }

}



async function notify(
    text
) {


    if (
        !extensionAPI.notifications
    )
        return;



    return await extensionAPI.notifications.create({

        type:
            "basic",

        iconUrl:
            ICONS.APP,

        title:
            APP.NAME,

        message:
            text

    });


}



/* ==========================================================================
   Alarm System
   ========================================================================== */

extensionAPI.alarms.create(
    "vidora-cleanup",
    {
        periodInMinutes:60
    }
);



extensionAPI.alarms.onAlarm.addListener(
    (alarm)=>{


        if(
            alarm.name !== "vidora-cleanup"
        )
            return;


        logger.debug(
            "Cleanup task executed"
        );


    }
);



/* ==========================================================================
   Export
   ========================================================================== */

logger.info(
    "Background ready"
);