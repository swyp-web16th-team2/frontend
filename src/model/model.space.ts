import z from "zod"

const MyProfileSchemaModel = {
  myNickname : z.string().trim().min(1, "최대 8자까지 이름을 입력해주세요.").min(2, "최소 두자 이상 8자 이하로 입력해주세요.").max(8, "최대 8자까지 입력할 수 있어요."),

  myPassword : z.string().trim().regex(/^[0-9]{4}$/, "숫자 4자리 비밀번호를 입력해주세요."),

  myNickNameLength : z.number().optional(),

  myProfileImg : z.instanceof(FormData).optional()
}

export const scheduleError = "현재 시각 이후의 일정을 선택해 주세요."
export const isAvailableSchedule = (value: string) => Date.parse(value) >= Date.now()

const SpaceInfoSchemaModel = {
  /** 스페이스 명 */
  spaceName : z.string().trim().min(1, "최대 8자까지 이름을 입력해주세요.").min(2, "최소 두자 이상 8자 이하로 입력해주세요.").max(8, "최대 8자까지 입력할 수 있어요."),

  /** 약속 일정 */
  spacePromiseSchedule : z.string().min(1, "약속 일정을 설정해주세요.")
    .refine(isAvailableSchedule, scheduleError)
    .transform(date => new Date(date).toISOString()),

  /** 스페이스 멤버 */
  spaceExpectMembers : z.number().min(2, "나를 포함해 최소 2명까지 참여할 수 있어요.").max(8, "나를 포함해 최대 8명까지 참여할 수 있어요."),
}

/** 출발 지점 입력 챕터 모델 */
const StartingPointModel = {
  /** 출발 지점 */
  startingPoint : z.object({
    externalPlaceId : z.string(),
    name : z.string(),
    address : z.string(),
    latitude : z.number(),
    longitude : z.number()
  }),
  
  /** 출발 지점 input value */
  inputStartingPoint : z.string().optional()
}

/** 오늘의 취향 선택 챕터 모델 */
const SpaceTasteCollectionModel = {
  /** 오늘의 취향 */
  tasteCollections : z.string().array().min(1),

  /** 함께 방문하고 싶은 장소 */
  recommendPlace : z.object({
    externalPlaceId : z.string(),
    name : z.string(),
    address : z.string(),
    latitude : z.number(),
    longitude : z.number(),
    district : z.string(),
    subwayLine : z.string().nullable()
  }).optional(),

  /** * 함께 방문하고 싶은 장소 value */
  inputRecommendPlace : z.string().optional(),

  selectedRecommandPlace : z.object({
    externalPlaceId : z.string(),
    name : z.string(),
    address : z.string(),
    latitude : z.number(),
    longitude : z.number(),
    district : z.string(),
    subwayLine : z.string().nullable()
  }).optional()
}

/** 프로필 수정 모델 */
const MyProfilePatchSchemaModel = {
  myNickname : MyProfileSchemaModel.myNickname,

  myProfileImg : MyProfileSchemaModel.myProfileImg,
}

/** 약속 수정 모델 */
const SpacePatchShchemaModel = {
  spaceName : SpaceInfoSchemaModel.spaceName,
  spacePromiseSchedule : SpaceInfoSchemaModel.spacePromiseSchedule,
  meetingName : z.string().min(1, "약속이름을 입력해주세요.")
}

/** 프로필 정보 폼 챕터 스키마 */
export const SpaceMyProfileShema = z.object(MyProfileSchemaModel);

/** 모임 정보 폼 챕터 스키마 */
export const SpaceInfoShema = z.object(SpaceInfoSchemaModel);

/** 출발 지점 폼 챕터 스키마 */
export const SpaceStartingPointSchema = z.object(StartingPointModel);

/** 오늘의 취향 선택 폼 챕터 스키마 */
export const SpaceTasteCollectionShema = z.object(SpaceTasteCollectionModel);

/** 모임 생성 폼 스키마 */
export const SpaceCreateSchema = z.object({
    ...MyProfileSchemaModel,
    ...SpaceInfoSchemaModel,
})

/** 모임홈 내정보 수정 스키마 */
export const SpaceMyProfilePatchSchema = z.object(MyProfilePatchSchemaModel);

/** 약속 수정 스키마  */
export const SpacePatchShchema = z.object(SpacePatchShchemaModel)

