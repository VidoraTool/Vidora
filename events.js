/******************************************************************************
 * Vidora
 * Event Manager
 * Version: 1.0.0
 ******************************************************************************/

"use strict";

import logger from "./logger.js";


/* ==========================================================================
   Event Manager
   ========================================================================== */

class EventManager {


    constructor() {

        this.events = new Map();

    }


    /**
     * Register event listener
     */
    on(event, callback) {

        if (!this.events.has(event)) {

            this.events.set(
                event,
                []
            );

        }


        this.events
            .get(event)
            .push(callback);


        logger.debug(
            "Event listener added:",
            event
        );


        return () => {

            this.off(
                event,
                callback
            );

        };

    }



    /**
     * Remove listener
     */
    off(event, callback) {

        if (!this.events.has(event))
            return;


        const listeners =
            this.events.get(event);


        const filtered =
            listeners.filter(
                listener =>
                    listener !== callback
            );


        this.events.set(
            event,
            filtered
        );


        logger.debug(
            "Event listener removed:",
            event
        );

    }



    /**
     * Trigger event
     */
    emit(event, data = null) {


        if (!this.events.has(event)) {

            logger.debug(
                "No listeners for event:",
                event
            );

            return;

        }


        logger.debug(
            "Event emitted:",
            event,
            data
        );


        const listeners =
            this.events.get(event);


        listeners.forEach(
            callback => {

                try {

                    callback(data);

                }
                catch(error) {

                    logger.error(
                        "Event callback error:",
                        event,
                        error
                    );

                }

            }
        );

    }



    /**
     * Async Event
     */
    async emitAsync(
        event,
        data = null
    ) {


        if (!this.events.has(event))
            return [];


        const listeners =
            this.events.get(event);


        const results =
            await Promise.all(

                listeners.map(
                    async callback => {

                        try {

                            return await callback(data);

                        }
                        catch(error) {

                            logger.error(
                                "Async event error:",
                                event,
                                error
                            );

                            return null;

                        }

                    }
                )

            );


        return results;

    }



    /**
     * Remove all listeners
     */
    clear(event = null) {


        if (event) {

            this.events.delete(event);

            return;

        }


        this.events.clear();


        logger.debug(
            "All events cleared"
        );

    }



    /**
     * Check listeners
     */
    has(event) {

        return (
            this.events.has(event) &&
            this.events.get(event).length > 0
        );

    }



    /**
     * Count listeners
     */
    count(event) {


        if (!this.events.has(event))
            return 0;


        return this.events
            .get(event)
            .length;

    }


}


/* ==========================================================================
   Singleton
   ========================================================================== */

export const events =
    new EventManager();


export default events;