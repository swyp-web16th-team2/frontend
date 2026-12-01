import { useMemo } from "react";

import { useWatch } from "react-hook-form"

import { SpaceInfoShema, SpaceMyProfileShema, SpaceStartingPointSchema, SpaceTasteCollectionShema } from "@/model/model.space"

/** 모임 form 검증 훅 */
export const useSpaceFormValidataHook = () => {

    const [ myNickname, myPassword ] = useWatch<SPACE_MY_PROFILE_ITEM>({
        name : ["myNickname", "myPassword"]
    });

    const [ spaceName, spacePromiseSchedule, spaceExpectMembers ] = useWatch<SPACE_INFO_ITEM>({
        name : ["spaceName", "spacePromiseSchedule", "spaceExpectMembers"]
    });

    const startingPoint = useWatch<SPACE_STARTING_POINT_ITEM>({
        name : "startingPoint"
    });

    const [ tasteCollections, recommendPlace ] = useWatch<SPACE_TASTE_COLLECTION>({
        name : ["tasteCollections", "recommendPlace"]
    });

    /** 프로필 정보 입력 완료 여부 */
    const isNextMyProfile = useMemo(() => {
        return SpaceMyProfileShema.safeParse({ myNickname, myPassword }).success;
    },[myNickname, myPassword]);

    /** 모임 정보 입력 완료 여부 */
    const isNextSpaceInfo = useMemo(() => {
        return SpaceInfoShema.safeParse({ spaceName, spacePromiseSchedule, spaceExpectMembers }).success;
    },[spaceName, spacePromiseSchedule, spaceExpectMembers]);

    /** 출발 지점 입력 완료 여부 */
    const isStartingPoint = useMemo(() => {
        return SpaceStartingPointSchema.safeParse({ startingPoint }).success;
    },[startingPoint]);

    /** 취향 선택 완료 여부 */
    const isTasteCollection = useMemo(() => {
        return SpaceTasteCollectionShema.safeParse({ tasteCollections }).success;
    },[tasteCollections]);

    /** 함께 방문하고 싶은 장소 입력 완료 여부 */
    const isRecommendPlace = useMemo(() => {
        return typeof recommendPlace === "string" && recommendPlace.trim().length > 0;
    },[recommendPlace])


    return { isNextMyProfile, isNextSpaceInfo, isStartingPoint, isTasteCollection, isRecommendPlace }
}
