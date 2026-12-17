import { useMemo } from "react";

import { useWatch } from "react-hook-form"

import { SpaceInfoShema, SpaceMyProfileShema, SpaceStartingPointSchema, SpaceTasteCollectionShema } from "@/model/model.space"

/** 모임 form 검증 훅 */
export const useSpaceFormValidataHook = () => {

    const [ myNickname, myPassword ] = useWatch<FORM.SPACE_MY_PROFILE_ITEM>({
        name : ["myNickname", "myPassword"]
    });

    const [ spaceName, spacePromiseSchedule, spaceExpectMembers ] = useWatch<FORM.SPACE_INFO_ITEM>({
        name : ["spaceName", "spacePromiseSchedule", "spaceExpectMembers"]
    });

    const startingPoint = useWatch<FORM.SPACE_STARTING_POINT_ITEM>({
        name : "startingPoint"
    });

    const [ tasteCollections, recommendPlace, selectedRecommandPlace ] = useWatch<FORM.SPACE_TASTE_COLLECTION>({
        name : ["tasteCollections", "recommendPlace", "selectedRecommandPlace"]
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
        return SpaceStartingPointSchema.safeParse({ startingPoint }).data?.startingPoint;
    },[startingPoint]);

    /** 취향 선택 완료 여부 */
    const tasteCollectionLength = useMemo(() => {
        return SpaceTasteCollectionShema.safeParse({ tasteCollections }).data?.tasteCollections.length;
    },[tasteCollections]);

    /** 함께 방문하고 싶은 장소 입력 완료 여부 */
    const isRecommendPlace = useMemo(() => {
        return SpaceTasteCollectionShema.shape.recommendPlace.safeParse(recommendPlace).data;
    },[recommendPlace]);

    const isSelectedRecommandPlace = useMemo(() => {
        return SpaceTasteCollectionShema.shape.selectedRecommandPlace.safeParse(selectedRecommandPlace).data;
    },[selectedRecommandPlace])

    const isPassword = useMemo(() => {
        return SpaceMyProfileShema.shape.myPassword.safeParse(myPassword).success
    },[myPassword])


    return { isNextMyProfile, isNextSpaceInfo, isStartingPoint, tasteCollectionLength, isRecommendPlace, isSelectedRecommandPlace, isPassword }
}
