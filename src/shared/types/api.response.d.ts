declare global {

    /** 400. 요청 검증 실패 또는 업로드 파일 누락, 빈 파일, 매직 바이트 불일치. */
    type VALIDATION_ERROR = 'VALIDATION_ERROR'

    /** 400. JSON 파싱 실패 또는 잘못된 multipart 업로드 형식. */
    type BAD_REQUEST = 'BAD_REQUEST'

    /** 401. 세션 쿠키가 없거나 세션이 만료 또는 폐기됨. */
    type UNAUTHENTICATED = 'UNAUTHENTICATED'

    /** 401. PIN이 일치하지 않거나 해당 공간에 프로필이 없음. */
    type INVALID_PIN = 'INVALID_PIN'

    /** 401. 카카오 웹훅 Authorization 헤더 검증 실패. */
    type KAKAO_WEBHOOK_UNAUTHORIZED = 'KAKAO_WEBHOOK_UNAUTHORIZED'

    /** 403. 비웹훅 변경 요청에 허용되지 않은 Origin이 전달됨. */
    type CSRF_ORIGIN_DENIED = 'CSRF_ORIGIN_DENIED'

    /** 403. 유효한 세션이지만 요청한 공간에 소속되지 않음. */
    type SPACE_ACCESS_DENIED = 'SPACE_ACCESS_DENIED'

    /** 403. 모임장이 아닌 사용자가 모임 설정 변경을 요청함. */
    type HOST_ONLY_ACTION = 'HOST_ONLY_ACTION'

    /** 404. 요청한 모임 공간이 없음. */
    type SPACE_NOT_FOUND = 'SPACE_NOT_FOUND'

    /** 404. 해당 공간에 최신 모임 회차가 없음. */
    type MEETING_NOT_FOUND = 'MEETING_NOT_FOUND'

    /** 404. 등록되지 않은 API 경로 또는 메서드를 요청함. */
    type NOT_FOUND = 'NOT_FOUND'

    /** 409. 모임 공간의 정원 8명에 도달함. */
    type SPACE_FULL = 'SPACE_FULL'

    /** 409. 같은 모임 공간에 이미 사용 중인 닉네임이 있음. */
    type NICKNAME_TAKEN = 'NICKNAME_TAKEN'

    /** 409. 투표 마감 이후 신규 모임원 참가를 요청함. */
    type MEETING_JOIN_CLOSED = 'MEETING_JOIN_CLOSED'

    /** 409. 입력 수집 상태가 아닐 때 출발지, 취향 또는 장소 제안을 수정함. */
    type MEETING_INPUT_CLOSED = 'MEETING_INPUT_CLOSED'

    /** 409. 투표 마감 이후 초대 공유 기록을 요청함. */
    type MEETING_SHARE_CLOSED = 'MEETING_SHARE_CLOSED'

    /** 409. 종료된 모임의 이름 또는 예정 일시를 수정함. */
    type MEETING_ALREADY_ENDED = 'MEETING_ALREADY_ENDED'

    /** 413. 업로드 파일 크기가 5 MiB 이상이거나 요청 본문 크기 제한을 초과함. */
    type PAYLOAD_TOO_LARGE = 'PAYLOAD_TOO_LARGE'

    /** 415. 지원하지 않는 콘텐츠 유형 또는 문자셋을 사용함. */
    type UNSUPPORTED_MEDIA_TYPE = 'UNSUPPORTED_MEDIA_TYPE'

    /** 429. 해당 공간과 프로필의 PIN 시도 제한을 초과함. */
    type PIN_ATTEMPTS_EXCEEDED = 'PIN_ATTEMPTS_EXCEEDED'

    /** 429. IP 기준 분당 요청 한도를 초과함. */
    type TOO_MANY_REQUESTS = 'TOO_MANY_REQUESTS'

    /** 500 / 502 / 503. 서버 또는 DB 오류, 외부 서비스 장애나 타임아웃, 서버 설정 누락. */
    type INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR';

    interface RESPONSE_LIST_MODEL<T> {
        items : T
        meta : {
            /** offset : 1부터 시작 */
            page : number,

            /** limit */
            size : number,

            /** 총 갯수 */
            totalCount : number,

            /** 마지막 페이지 여부 */
            isEnd : false
        }
    }
}

export {}
