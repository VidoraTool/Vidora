/******************************************************************************
 * Vidora
 * Sidebar Controller
 * Version: 1.0.0
 ******************************************************************************/

"use strict";


import {
    MESSAGES,
    EVENTS
} from "../constants.js";


import logger from "../logger.js";


import storage from "../storage.js";


import events from "../events.js";


/* ==========================================================================
   State
   ========================================================================== */

const state = {

    video: null,

    initialized: false

};


/* ==========================================================================
   DOM Elements
   ========================================================================== */

const elements = {};


function cacheElements() {


    elements.close =
        document.querySelector(
            "#close-sidebar"
        );


    elements.title =
        document.querySelector(
            "#video-title"
        );


    elements.channel =
        document.querySelector(
            "#video-channel"
        );


    elements.score =
        document.querySelector(
            "#seo-score"
        );


    elements.thumbnail =
        document.querySelector(
            "#thumbnail-preview"
        );


    elements.notes =
        document.querySelector(
            "#video-notes"
        );


    elements.saveNote =
        document.querySelector(
            "#save-note"
        );


}



/* ==========================================================================
   Init
   ========================================================================== */


async function init() {


    if(state.initialized)
        return;


    logger.info(
        "Vidora sidebar initialized"
    );


    cacheElements();


    bindEvents();


    await loadSettings();


    state.initialized = true;


}



/* ==========================================================================
   Events
   ========================================================================== */


function bindEvents() {


    elements.close
        ?.addEventListener(
            "click",
            closeSidebar
        );


    elements.saveNote
        ?.addEventListener(
            "click",
            saveNote
        );



    events.on(
        EVENTS.VIDEO_CHANGED,
        updateVideo
    );


}



/* ==========================================================================
   Update Video
   ========================================================================== */


async function updateVideo(video) {


    if(!video)
        return;


    logger.info(
        "Sidebar update:",
        video
    );


    state.video =
        video;



    if(elements.title)
        elements.title.textContent =
            video.title || "Unknown";



    if(elements.channel)
        elements.channel.textContent =
            video.channel || "Unknown";



    if(elements.thumbnail)
        elements.thumbnail.src =
            video.thumbnail;



    await loadNote(
        video.id
    );


}



/* ==========================================================================
   SEO Score
   ========================================================================== */


function updateSEOScore(score = 0) {


    if(!elements.score)
        return;


    elements.score.textContent =
        score;


}



/* ==========================================================================
   Notes
   ========================================================================== */


async function loadNote(videoId) {


    if(!videoId)
        return;


    const notes =
        await storage.getNotes();



    const note =
        notes[videoId];



    elements.notes.value =
        note?.text || "";



}



async function saveNote() {


    if(!state.video)
        return;



    await storage.saveNote(

        state.video.id,

        elements.notes.value

    );


    logger.info(
        "Note saved"
    );


}



/* ==========================================================================
   Settings
   ========================================================================== */


async function loadSettings() {


    const settings =
        await storage.getSettings();


    logger.debug(
        "Settings loaded:",
        settings
    );


}



/* ==========================================================================
   Sidebar Control
   ========================================================================== */


function closeSidebar() {


    logger.debug(
        "Closing sidebar"
    );


    window.postMessage({

        source:
            "vidora",

        action:
            "closeSidebar"


    });


}



/* ==========================================================================
   Runtime Messages
   ========================================================================== */


browser.runtime.onMessage
.addListener(
    async(message)=>{


        switch(message.action){


            case "UPDATE_VIDEO":


                updateVideo(
                    message.data
                );

                break;



            case "UPDATE_SEO":


                updateSEOScore(
                    message.score
                );

                break;


        }


    }
);




/* ==========================================================================
   Start
   ========================================================================== */


init();