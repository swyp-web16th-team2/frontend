import { useCallback, useEffect, useRef } from "react";

import { useParams } from "react-router-dom";

import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";

import { useVotingCandidatesHook } from "./useVotingCandidatesHook";
import { useNavigateHook } from "@/shared/hooks/useNavigateHook";
import { useMyProfileHook } from "@/entities/profile/hooks/useMyProfileHook";

export const useVotingCompleteSocketHook = () => {

    const socket = useRef<Socket | null>(null);

    const { roomId, meetingId } = useParams();

    const { navigation } = useNavigateHook();

    const { me } = useMyProfileHook();

    const isHostRef = useRef(me?.profile.isHost);

    useEffect(() => {
        isHostRef.current = me?.profile.isHost;
    }, [me?.profile.isHost]);

    const { RefetchCandidates } = useVotingCandidatesHook();

    function Connect() {
        socket.current?.emit(
            "meeting:collecting:subscribe",
            roomId,
            (ack: { subscribed: boolean; spaceId?: string }) => {
                if (!ack?.subscribed) {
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

        socket.current?.on(
            "meeting:collecting:updated",
            (res: {
                completedMembers: number;
                currentMembers: number;
                expectedMembers: number;
                meetingId : string;
                spaceId : string;
                trigger : "input_updated" | "voting_started" | "ballot_updated" | "voting_closed" | "place_confirmed";
                updatedAt: string;
            }) => {
                RefetchCandidates();
                switch (res.trigger) {
                    case "ballot_updated":
                    break;

                    case "voting_closed":
                        if(isHostRef.current) {
                            navigation(`/space/voting/${roomId}/result/${meetingId}/confirm`)
                        }
                    break;

                    case "place_confirmed":
                        if(isHostRef.current === false) {
                            navigation(`/space/voting/${roomId}/result/${meetingId}/complete`)
                            // alert("모임'원' 모임 홈으로 이동시켜")
                        }
                    break;
                
                    default: console.log("useVotingCompleteSocketHook undefined socket trigger",res); break;
                }
            },
        );
    },[])

    return { Connect, Disconnect }
}