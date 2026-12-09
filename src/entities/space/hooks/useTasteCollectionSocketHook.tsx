import { useCallback, useEffect, useRef } from "react"

import { useParams } from "react-router-dom";

import { io } from "socket.io-client";
import type { Socket } from "socket.io-client"

import { useSpaceTasteCollectionHook } from "./useSpaceTasteCollectionHook";
import { useSpaceInqueryHook } from "./useSpaceInqueryHook";

export const useTasteCollectionSocketHook = () => {

    const { RefetchSpaceImnquery } = useSpaceInqueryHook();

    const { RefetchTastesCollection } = useSpaceTasteCollectionHook();

    const socket = useRef<Socket | null>(null);

    const { roomId } = useParams();

    function Connect(){
        socket.current?.emit("meeting:collecting:subscribe",roomId, (ack: { subscribed: boolean; spaceId?: string }) => {
            if (ack?.subscribed) {

            }
            else {
                console.warn('meeting:collecting:subscribe 실패:', roomId);
            }
        })
    }

    const Disconnect = useCallback(() => {
        socket.current?.disconnect();
        socket.current = null;
    }, []);

    useEffect(() => {
        if(socket.current) return

        socket.current = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
            path : "/socket.io",
            transports : ["websocket", "polling"],
             withCredentials: true,
        });
        
        socket.current?.on("connect",() => {
            console.log("22")
        });

        socket.current?.on("connect_error", (err) => {
            console.log("connect_error due to", err);
        });

        /** */
        socket.current?.on("meeting:collecting:updated", () => {
            RefetchTastesCollection()
            RefetchSpaceImnquery();
        });

        /** */
        socket.current?.on("meeting:collecting:subscribe", () => {
            console.log("33")
        });
    },[])

    return { Connect, Disconnect }
}