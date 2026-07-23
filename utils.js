/******************************************************************************
 * Vidora
 * Utilities
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import logger from "./logger.js";


/* ==========================================================================
   General Helpers
   ========================================================================== */

export function sleep(ms) {

    return new Promise(resolve => {

        setTimeout(resolve, ms);

    });

}


export function clamp(value, min, max) {

    return Math.min(
        Math.max(value, min),
        max
    );

}


export function random(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


export function uuid() {

    return crypto.randomUUID();

}


/* ==========================================================================
   Text Helpers
   ========================================================================== */


export function cleanText(text = "") {

    return text
        .replace(/\s+/g, " ")
        .trim();

}


export function countCharacters(text = "") {

    return cleanText(text).length;

}


export function countWords(text = "") {

    const cleaned =
        cleanText(text);


    if (!cleaned)
        return 0;


    return cleaned.split(" ").length;

}


export function extractKeywords(text = "", limit = 10) {

    const words =
        cleanText(text)
        .toLowerCase()
        .replace(/[^\wäöüß ]/gi, "")
        .split(" ");


    const ignore = [

        "der",
        "die",
        "das",
        "und",
        "oder",
        "ein",
        "eine",
        "the",
        "a",
        "an",
        "to",
        "of",
        "for",
        "in"

    ];


    const map = {};


    words.forEach(word => {

        if (
            word.length < 4 ||
            ignore.includes(word)
        )
            return;


        map[word] =
            (map[word] || 0) + 1;

    });


    return Object.entries(map)

        .sort(
            (a, b) =>
                b[1] - a[1]
        )

        .slice(0, limit)

        .map(item => item[0]);

}



/* ==========================================================================
   YouTube Helpers
   ========================================================================== */


export function isYouTubeURL(url = "") {

    return (
        url.includes("youtube.com") ||
        url.includes("youtu.be")
    );

}



export function extractVideoId(url = "") {

    try {

        const parsed =
            new URL(url);


        if (
            parsed.hostname.includes("youtu.be")
        ) {

            return parsed.pathname
                .replace("/", "");

        }


        return parsed.searchParams.get("v");


    } catch(error) {

        logger.warn(
            "Invalid YouTube URL",
            url
        );

        return null;

    }

}



export function isVideoPage(url = "") {

    return Boolean(
        extractVideoId(url)
    );

}



/* ==========================================================================
   Number Formatting
   ========================================================================== */


export function formatNumber(number = 0) {

    return new Intl.NumberFormat(
        "en-US",
        {
            notation: "compact",
            maximumFractionDigits: 1
        }

    ).format(number);

}



export function formatDuration(seconds = 0) {

    const h =
        Math.floor(seconds / 3600);


    const m =
        Math.floor(
            (seconds % 3600) / 60
        );


    const s =
        seconds % 60;


    if (h > 0) {

        return `${h}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;

    }


    return `${m}:${String(s).padStart(2,"0")}`;

}



/* ==========================================================================
   SEO Helpers
   ========================================================================== */


export function calculatePercentage(
    value,
    max
) {

    if (max <= 0)
        return 0;


    return Math.round(
        (value / max) * 100
    );

}



export function calculateScore(parts = []) {

    if (!parts.length)
        return 0;


    const total =
        parts.reduce(
            (sum, item) =>
                sum + item,
            0
        );


    return Math.round(
        total / parts.length
    );

}



/* ==========================================================================
   Image Helpers
   ========================================================================== */


export function getThumbnailURL(videoId) {

    return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

}



/* ==========================================================================
   File Helpers
   ========================================================================== */


export function createJSONBlob(data) {

    return new Blob(

        [
            JSON.stringify(
                data,
                null,
                2
            )

        ],

        {
            type: "application/json"
        }

    );

}



export function downloadFilename(
    name,
    extension
) {

    const date =
        new Date()
        .toISOString()
        .split("T")[0];


    return `${name}_${date}.${extension}`;

}



/* ==========================================================================
   Debug
   ========================================================================== */


export function inspect(object) {

    logger.debug(
        "Inspect:",
        object
    );

    return object;

}