import { useCallback, useEffect, useRef } from "react";

import { useParams } from "react-router-dom";

import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";

import { useVotingTasteCollectionHook } from "./useVotingTasteCollectionHook";
import { useSpaceInqueryHook } from "../../space/hooks/useSpaceInqueryHook";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";

export const useVotingTasteCollectionSocketHook = () => {

    const { spaceInquery } = useSpaceInqueryHook();

    const { RefetchTastesCollection } = useVotingTasteCollectionHook();

    const { navigation } = useNavigateHook();

    const socket = useRef<Socket | null>(null);

    const { roomId } = useParams();

    function Connect() {
        socket.current?.emit(
            "meeting:collecting:subscribe",
            roomId,
            (ack: { subscribed: boolean; spaceId?: string }) => {
                if (ack?.subscribed) {
                } else {
                    console.warn("meeting:collecting:subscribe 실패:", roomId);
                }
            },
        );
    }

    const Disconnect = useCallback(() => {
        socket.current?.disconnect();
        socket.current = null;
    }, []);

    useEffect(() => {
        if (socket.current) return;

        socket.current = io(import.meta.env.VITE_LETTER_SHARED_SOCKET_URL, {
            path: "/socket.io",
            transports: ["websocket", "polling"],
            withCredentials: true,
        });

        socket.current?.on("connect", () => {});

        socket.current?.on("connect_error", (err) => {
            console.log("connect_error due to", err);
        });

        /** */
        socket.current?.on(
            "meeting:collecting:updated",
            (res: {
                completedMembers: number;
                currentMembers: number;
                expectedMembers: number;
                meetingId : string;
                spaceId : string;
                trigger : "input_updated" | "voting_started";
                updatedAt: string;
            }) => {

                if(res.trigger === "input_updated") {
                    console.log("input-updated",res)
                    RefetchTastesCollection();
                }

                if(res.trigger === "voting_started") {
                    navigation(`/space/voting/${roomId}/entrance/${spaceInquery?.meeting.id}`);
                }
            },
        );

        /** */
        socket.current?.on("meeting:collecting:subscribe", (res) => {
            console.log("meeting:collecting:subscribe", res);
        });
    }, []);

    return { Connect, Disconnect };
};
