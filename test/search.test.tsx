import { expect, test, vi } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import { renderForm, button } from './form'
import { InputSearchMyPlace } from '@/features/place-search/Input.searchPlace'
import { ListStartingPointSearch } from '@/features/starting-point/List.StartingPointSearch'
import { BtnSubmitStartingPoint } from '@/features/starting-point/Button.SubmitMyStartingPoint'
import { ListTasteCollection } from '@/features/taste-input/List.TasteCollection'
import { BtnRecommendPlace } from '@/features/place-search/Button.RecommendPlace'
import { ListRecommandPlaceSearch } from '@/features/place-search/List.RecommandPlaceSearch'
import { API_GET_SEARCH_PLACE } from '@/entities/places/api/api.get.search.places'

vi.mock('@/entities/places/api/api.get.search.places', () => ({ API_GET_SEARCH_PLACE: vi.fn() }))
const places = ['서울역', '서울숲'].map(name => ({
  name, externalPlaceId: name, address: '서울', latitude: 37.5, longitude: 127,
  district: '서울', subwayLine: null,
}))

const items: ITEM.SEARCH_PLACE[] = places.map(place => ({ ...place, category: '장소' }))

async function search() {
  vi.mocked(API_GET_SEARCH_PLACE).mockResolvedValue({ items, meta: { page: 1, size: 2, isEnd: false, totalCount: 2 } })
  expect(screen.getByPlaceholderText('지하철역, 장소 또는 지역을 입력해 주세요')).toBeTruthy()
  fireEvent.input(screen.getByRole('textbox'), { target: { value: '서 울' } })
  await screen.findByText('서울역', {}, { timeout: 2000 })
  expect(API_GET_SEARCH_PLACE).toHaveBeenCalledWith('서울', 1)
}

// 검색 결과가 떠도 출발지를 선택하기 전까지는 제출 버튼이 비활성 상태여야 한다.
test('출발지 검색 결과를 선택해야 제출할 수 있다', async () => {
  const form = renderForm(<><InputSearchMyPlace /><ListStartingPointSearch /><BtnSubmitStartingPoint /></>)
  await search()
  expect(button('여기서 출발해요').disabled).toBe(true)
  fireEvent.click(screen.getByText('서울역'))
  expect(form.getValues('startingPoint')).toEqual(items[0])
  expect(button('여기서 출발해요').disabled).toBe(false)
})

// 네 번째 취향 선택은 무시하고, 기존 선택을 하나 해제한 뒤에는 새 취향을 추가할 수 있어야 한다.
test('취향은 세 개까지만 선택되며 해제 후 교체할 수 있다', () => {
  const form = renderForm(<ListTasteCollection />, { tasteCollections: [] })
  const choices = screen.getAllByRole('button').slice(0, 4)
  choices.forEach(choice => fireEvent.click(choice))
  const labels = choices.map(choice => choice.textContent)
  expect(form.getValues('tasteCollections')).toEqual(labels.slice(0, 3))
  fireEvent.click(choices[0])
  fireEvent.click(choices[3])
  expect(form.getValues('tasteCollections')).toEqual(labels.slice(1))
})

// 서울역을 선택한 뒤 서울숲으로 바꾸고 확정하면 최종 폼에는 서울숲 한 곳만 남아야 한다.
test('추천 장소를 다시 선택하면 마지막 한 곳만 등록된다', async () => {
  const form = renderForm(<BtnRecommendPlace><ListRecommandPlaceSearch /></BtnRecommendPlace>)
  fireEvent.click(button('장소 추천하기'))
  await search()
  expect(button('이 장소 제안할래요').disabled).toBe(true)
  fireEvent.click(screen.getByText('서울역'))
  expect(form.getValues('selectedRecommandPlace')).toEqual(items[0])
  fireEvent.click(screen.getByText('서울숲'))
  fireEvent.click(button('이 장소 제안할래요'))
  fireEvent.click(button('장소 추천'))
  await waitFor(() => expect(form.getValues('recommendPlace')).toEqual(places[1]))
})
