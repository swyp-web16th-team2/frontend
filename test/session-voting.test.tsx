import { expect, test, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { refreshSession, sessionRoute } from '@/features/invitation/sessionRoute'
import { useVotingCandidatesHook } from '@/entities/voting/hooks/useVotingCandidatesHook'

vi.mock('react-router-dom', () => ({ useParams: () => ({ roomId: 'r', meetingId: 'm' }) }))
const myInput = { placeProposalCompleted: true, startingPointCompleted: true, tasteCompleted: true }

test.each([
  ['new', 'VOTE_CLOSED', false, '/space/room/r/m'],
  ['host', 'VOTE_CLOSED', false, '/space/voting/r/result/m/confirm'],
  ['member', 'VOTE_CLOSED', true, '/space/voting/r/result/m/wating'],
  ['member', 'VOTING', true, '/space/voting/r/result/m/wating'],
  ['host', 'VOTING', false, '/space/voting/r/entrance/m'],
  ['new', 'VOTING', false, '/space/voting/r/entrance/m'],
  ['member', 'COLLECTING', false, '/space/voting/r/wating'],
  ['new', 'COLLECTING', false, '/space/invitation/r/form/mytaste'],
  ['member', 'CONFIRMED', false, '/space/room/r/m'],
  ['host', 'ENDED', true, '/space/room/r/m'],
] as const)('%s 세션에서 %s 상태와 투표 여부 %s에 따라 이동한다', (role, status, myVoteCompleted, path) => {
  expect(sessionRoute('r', { id: 'm', status, myVoteCompleted, myInput }, role)).toBe(path)
})

test('세션 변경 시 해당 방의 이전 권한과 투표 정보만 제거한다', async () => {
  const client = new QueryClient()
  const profile = import.meta.env.VITE_PROFILE_QUERY_KEY
  const votes = [import.meta.env.VITE_SPACE_QUERY_KEY, 'r', 'm', 'candidates']
  client.setQueryData([profile, 'r'], { isHost: true })
  client.setQueryData([profile, 'other'], { isHost: true })
  client.setQueryData(votes, { canCloseVoting: true })
  await refreshSession(client, 'r')
  expect(client.getQueryData([profile, 'r'])).toBeUndefined()
  expect(client.getQueryData(votes)).toBeUndefined()
  expect(client.getQueryData([profile, 'other'])).toEqual({ isHost: true })
})

test('소켓 없이 종료 응답으로 후보 목록과 최종 집계를 결합한다', async () => {
  const client = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } })
  const key = [import.meta.env.VITE_SPACE_QUERY_KEY, 'r', 'm', 'candidates']
  client.setQueryData(key, { meetingId: 'm', meetingStatus: 'VOTING', canCloseVoting: true,
    candidates: [{ id: 'a' }, { id: 'b', name: '서울숲' }], result: null })
  const { result } = renderHook(useVotingCandidatesHook, {
    wrapper: ({ children }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>,
  })
  await act(async () => {
    await result.current.applyVotingClose({
      meetingId: 'm', meetingStatus: 'VOTE_CLOSED', votingEndedAt: '2030-05-10T00:00:00Z',
      result: { winningCandidateIds: ['b'], candidates: [{ candidateId: 'b', voteCount: 3 }] },
    })
  })
  await waitFor(() => expect(result.current.meetingStatus).toBe('VOTE_CLOSED'))
  expect(result.current.canCloseVoting).toBe(false)
  expect(result.current.winningCandidates).toMatchObject([{ id: 'b', name: '서울숲', voteCount: 3 }])
})
