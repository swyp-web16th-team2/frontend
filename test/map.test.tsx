import { nearbyWithinWalk } from "@/entities/places/hooks/useSearchPlaceAroundHook"
import { SectionPlaceAround } from '@/widgets/Room/Section.PlaceAround'
import { beforeEach, expect, test, vi } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import { renderForm, button } from './form'
import { RecommandPlaceCollectionItem } from '@/features/place-search/RecommandPlaceAround/components/RecommandPlaceCollectionItem'
import { MeetingPlaceMapInfo } from '@/widgets/Room/MeetingPlaceMapInfo'
import { API_GET_PLACES_NEARBY } from '@/entities/places/api/api.get.places.nearby'
import { API_GET_SPACE_MAP } from '@/entities/space/api/api.get.space.map'

vi.mock('@/shared/util/LoadKakaoMaps', () => ({ LoadKakaoMaps: async () => window.kakao.maps }))
vi.mock('@/entities/places/api/api.get.places.nearby', () => ({ API_GET_PLACES_NEARBY: vi.fn() }))
vi.mock('@/entities/space/api/api.get.space.map', () => ({ API_GET_SPACE_MAP: vi.fn() }))
vi.mock('react-router-dom', () => ({ useParams: () => ({ roomId: 'r' }) }))

vi.mock('@/entities/space/hooks/useSpaceHomeHook', () => ({
  useSpaceHomeHook: () => ({ roomInfo: { meetingName: '저녁', confirmedPlace: center } }),
}))

const center = { name: '서울역', address: '서울', longitude: 126.97, latitude: 37.55 }
function mapData(items: ITEM.ROAD_CONTROL_ITEM[], level?: NonNullable<API_SUCCESS.API_GET_SPACE_MAP['congestion']>['level']): API_SUCCESS.API_GET_SPACE_MAP {
  const checkedAt = '2030-05-01T00:00:00Z'
  return {
    spaceId: 'r', meetingId: 'm', status: 'CONFIRMED', isHost: false, available: true, supported: true, center,
    roadControl: { items, count: items.length, hasControl: items.length > 0, radiusM: 500, checkedAt, isStale: false },
    congestion: level ? {
      level, areaCode: '1', areaName: center.name, distanceM: 100, measuredAt: checkedAt, isStale: false,
      message: null, populationMin: null, populationMax: null,
    } : null,
  }
}

const initMap = vi.fn()
const panTo = vi.fn()

// SDK가 지도 컨테이너에 오버레이를 붙이는 동작을 재현한다.
beforeEach(() => {
  class Shape { setMap() {} }
  vi.stubGlobal('kakao', { maps: {
    Map: class {
      readonly container: HTMLElement
      constructor(container: HTMLElement, options: unknown) {
        this.container = container
        initMap(container, options)
      }
      panTo = panTo
    },
    LatLng: class {
      constructor(latitude: number, longitude: number) { Object.assign(this, { latitude, longitude }) }
    },
    LatLngBounds: class { extend() {} },
    Marker: Shape,
    Polygon: Shape,
    CustomOverlay: class {
      readonly content: HTMLElement
      constructor({ content }: { content: HTMLElement }) { this.content = content }
      setMap(map: { container: HTMLElement } | null) {
        if (map) map.container.append(this.content)
        else this.content.remove()
      }
    },
    event: { addListener: vi.fn(), removeListener: vi.fn() },
  } })
})

// 후보의 좌표로 지도를 열고 카페·식당·놀거리·전체 탭을 순회하며 검색 요청과 화면에 표시되는 결과를 확인한다.
test('주변 둘러보기에서 지도를 열고 각 카테고리의 장소를 검색한다', async () => {
  vi.mocked(API_GET_PLACES_NEARBY).mockImplementation(async category => ({
    radiusM: 500, totalCount: 1,
    items: [{ ...center, name: category + ' 결과', externalPlaceId: category, category: category === 'ALL' ? 'CAFE' : category, categoryDetail: null, phone: null, distanceM: 250, kakaoPlaceUrl: null, walkMinutes: 5 }],
  }))
  renderForm(<RecommandPlaceCollectionItem item={{ ...center, id: 'station', sourceType: 'USER', proposerNicknames: ['하늘'],
    proposerCount: 1, aiCategory: null, aiReason: null, aiBasis: null, category: null,
    displayAddress: '서울', subwayLine: null, subwayLines: [], externalPlaceId: '1', voteCount: null, isLeading: false, }} />)
  fireEvent.click(button('주변 둘러보기'))
  await screen.findByText('ALL 결과')
  expect(initMap).toHaveBeenCalledWith(screen.getByLabelText('서울역 주변 지도'),
    expect.objectContaining({ center: { latitude: 37.55, longitude: 126.97 } }))
  for (const [tab, category] of [['카페', 'CAFE'], ['식당', 'FOOD'], ['놀거리', 'PLAY'], ['전체', 'ALL']]) {
    fireEvent.click(button(tab))
    await screen.findByText(category + ' 결과')
    expect(API_GET_PLACES_NEARBY).toHaveBeenCalledWith(category, 126.97, 37.55)
  }
  expect(panTo).toHaveBeenCalledWith({ latitude: 37.55, longitude: 126.97 })
  fireEvent.click(screen.getByText('ALL 결과'))
  fireEvent.click(button('주변 장소 목록으로 돌아가기'))
  expect(screen.getByText('ALL 결과')).toBeTruthy()
  expect(button('주변 지도 닫기')).toBeTruthy()
})

test.each([[true, false], [false, true], [true, true]])(
  '도로통제(%s)와 혼잡도(%s)의 지연 여부에 따라 서울 기준 시각을 표시한다',
  async (roadStale, congestionStale) => {
    const data = mapData([], 'NORMAL')
    Object.assign(data.roadControl!, { isStale: roadStale, checkedAt: '2030-05-01T04:04:00Z' })
    Object.assign(data.congestion!, { isStale: congestionStale, measuredAt: '2030-05-01T04:05:00Z' })
    vi.mocked(API_GET_SPACE_MAP).mockResolvedValue(data)
    renderForm(<MeetingPlaceMapInfo />)
    await screen.findByText('보통')
    expect(screen.getByText('도로통제').textContent?.includes('13:04 기준')).toBe(roadStale)
    expect(screen.getByText('혼잡도').textContent?.includes('13:05 기준')).toBe(congestionStale)
  },
)

// 서버의 혼잡도 네 단계가 각각 올바른 한글 문구로 표시되고 통제 건수가 0이면 목록이 열리지 않아야 한다.
test.each([
  ['RELAXED', '여유'], ['NORMAL', '보통'], ['SLIGHTLY_CROWDED', '약간 붐빔'], ['CROWDED', '붐빔'],
] as const)('혼잡도 %s 표시와 빈 도로통제 목록', async (level, label) => {
  vi.mocked(API_GET_SPACE_MAP).mockResolvedValue(mapData([], level))
  renderForm(<MeetingPlaceMapInfo />)
  await screen.findByText(label)
  expect(screen.queryByText(/기준$/)).toBeNull()
  expect(API_GET_SPACE_MAP).toHaveBeenCalledWith('r')
  fireEvent.click(screen.getByText('도로통제'))
  expect(screen.getByText('정보 없음')).toBeTruthy()
  expect(screen.queryByLabelText('장소 정보로 돌아가기')).toBeNull()
  await waitFor(() => expect(initMap).toHaveBeenCalledOnce())
})

// 목록에서 상세 정보를 열고 두 번 뒤로 가서 장소 정보로 돌아온 뒤, 지도 마커로 같은 통제 정보를 다시 연다.
test('도로통제 목록과 지도 마커에서 상세 정보를 열고 돌아간다', async () => {
  const road: ITEM.ROAD_CONTROL_ITEM = {
    title: null, place: null, distanceM: 100, startNodeName: null, endNodeName: null,
    id: 'road', latitude: 37.551, longitude: 126.971, type: 'CONSTRUCTION',
    roadName: '한강대로', control: '한 차로 통제', description: '포장 &amp; 보수',
    startedAt: '2030-05-01T00:00:00Z', expectedClearAt: null,
  }
  vi.mocked(API_GET_SPACE_MAP).mockResolvedValue(mapData([road]))
  renderForm(<MeetingPlaceMapInfo />)
  const marker = await screen.findByLabelText('공사 도로통제 정보 보기')
  fireEvent.click(screen.getByText('1건'))
  expect(screen.getByText('도로통제 1건')).toBeTruthy()
  fireEvent.click(screen.getByText('포장 & 보수'))
  expect(screen.getByText('한 차로 통제')).toBeTruthy()
  fireEvent.click(button('장소 정보로 돌아가기'))
  expect(screen.getByText('포장 & 보수')).toBeTruthy()
  fireEvent.click(button('장소 정보로 돌아가기'))
  expect(screen.getByText('혼잡도')).toBeTruthy()
  fireEvent.click(marker)
  expect(screen.getByText('한강대로')).toBeTruthy()
  expect(marker.getAttribute('aria-pressed')).toBe('true')
})

test('QA-66 홈과 더보기에서 도보 10분은 포함하고 11~13분은 제외한다', async () => {
  const items: ITEM.PLACE_AROUND[] = [10, 11, 12, 13].map(walkMinutes => ({
    ...center, name: '장소' + walkMinutes, externalPlaceId: String(walkMinutes), category: 'CAFE',
    categoryDetail: null, phone: null, distanceM: walkMinutes * 50, kakaoPlaceUrl: null, walkMinutes,
  }))
  vi.mocked(API_GET_PLACES_NEARBY).mockResolvedValue({ radiusM: 700, totalCount: 20, items })
  renderForm(<SectionPlaceAround />)
  await screen.findByText('장소10')
  expect(screen.queryAllByText(/장소1[123]/)).toHaveLength(0)
  fireEvent.click(button('주변 추천 장소 더보기'))
  await screen.findByText('총 1곳')
  expect(screen.getAllByText('장소10')).toHaveLength(2)
  expect(screen.queryAllByText(/장소1[123]/)).toHaveLength(0)
})

test('QA-66 지도 이동 후에도 약속 장소에서 도보 10분 이내인 곳만 남긴다', () => {
  const items: ITEM.PLACE_AROUND[] = [0.0045, 0.005].map(offset => ({
    ...center, latitude: center.latitude + offset, externalPlaceId: String(offset), category: 'CAFE',
    categoryDetail: null, phone: null, distanceM: 50, kakaoPlaceUrl: null, walkMinutes: 1,
  }))
  const filtered = nearbyWithinWalk({ radiusM: 700, totalCount: 2, items }, { x: center.longitude, y: center.latitude })
  expect(filtered.items.map(item => item.walkMinutes)).toEqual([10])
})
