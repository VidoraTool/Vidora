/******************************************************************************
 * Vidora
 * YouTube Content Script
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import {
    MESSAGES,
    EVENTS
} from "./constants.js";

import logger from "./logger.js";

import events from "./events.js";

import {
    extractVideoId,
    isVideoPage,
    cleanText
} from "./utils.js";


/* ==========================================================================
   State
   ========================================================================== */

const state = {

    currentVideoId: null,

    currentUrl: null,

    initialized: false,

    sidebarOpen: false

};


/* ==========================================================================
   Initialization
   ========================================================================== */

async function init() {


    if (state.initialized)
        return;


    logger.info(
        "Vidora content initialized"
    );


    state.initialized = true;


    observePageChanges();


    await analyzeCurrentPage();


}


/* ==========================================================================
   Runtime Messages
   ========================================================================== */

browser.runtime.onMessage.addListener(
    async (message) => {


        logger.debug(
            "Message:",
            message
        );


        switch(message.action) {


            case MESSAGES.PAGE_CHANGED:

                analyzeCurrentPage();

                break;



            case MESSAGES.RUN_ANALYSIS:

                analyzeCurrentPage();

                break;



            case MESSAGES.TOGGLE_SIDEBAR:

                toggleSidebar();

                break;


        }


    }
);



/* ==========================================================================
   Analyze Current Page
   ========================================================================== */

async function analyzeCurrentPage() {


    const url =
        window.location.href;


    if (
        !isVideoPage(url)
    ) {


        logger.debug(
            "Not a video page"
        );


        return;

    }



    const videoId =
        extractVideoId(url);



    if (
        videoId === state.currentVideoId
    )
        return;



    state.currentVideoId =
        videoId;


    state.currentUrl =
        url;



    const video =
        extractVideoData();



    logger.info(
        "Video detected:",
        video
    );


    events.emit(
        EVENTS.VIDEO_CHANGED,
        video
    );



    browser.runtime.sendMessage({

        action:
            "VIDEO_DETECTED",

        data:
            video

    });


}



/* ==========================================================================
   Extract Video Data
   ========================================================================== */

function extractVideoData() {


    return {

        id:
            state.currentVideoId,


        url:
            window.location.href,


        title:
            getTitle(),


        description:
            getDescription(),


        channel:
            getChannel(),


        thumbnail:
            `https://i.ytimg.com/vi/${state.currentVideoId}/maxresdefault.jpg`,


        detectedAt:
            Date.now()

    };


}



/* ==========================================================================
   Title
   ========================================================================== */

function getTitle() {


    const element =
        document.querySelector(
            "h1.ytd-watch-metadata yt-formatted-string"
        );


    if(element)
        return cleanText(
            element.textContent
        );



    return document.title
        .replace(
            " - YouTube",
            ""
        );

}



/* ==========================================================================
   Description
   ========================================================================== */

function getDescription() {


    const element =
        document.querySelector(
            "#description-inline-expander"
        );


    if(!element)
        return "";



    return cleanText(
        element.innerText
    );

}



/* ==========================================================================
   Channel
   ========================================================================== */

function getChannel() {


    const element =
        document.querySelector(
            "ytd-channel-name a"
        );


    if(!element)
        return null;



    return cleanText(
        element.textContent
    );

}



/* ==========================================================================
   YouTube SPA Observer
   ========================================================================== */

function observePageChanges() {


    let lastUrl =
        location.href;



    new MutationObserver(
        () => {


            const current =
                location.href;



            if(
                current !== lastUrl
            ) {


                lastUrl =
                    current;


                logger.debug(
                    "URL changed"
                );


                setTimeout(
                    analyzeCurrentPage,
                    1000
                );


            }


        }

    ).observe(

        document,

        {
            subtree:true,

            childList:true

        }

    );


}



/* ==========================================================================
   Sidebar Control
   ========================================================================== */

function toggleSidebar() {


    state.sidebarOpen =
        !state.sidebarOpen;



    events.emit(
        EVENTS.SIDEBAR_OPENED,
        {
            open:
                state.sidebarOpen
        }
    );


    logger.info(
        "Sidebar state:",
        state.sidebarOpen
    );


}



/* ==========================================================================
   Start
   ========================================================================== */

init();