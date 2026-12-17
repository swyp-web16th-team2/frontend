import type { ReactNode } from 'react'
import { FormProvider, useForm, type DefaultValues } from 'react-hook-form'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, renderHook, screen } from '@testing-library/react'

export const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name })

type Fields = FORM.SPACE_CREATE_ITEM & FORM.SPACE_STARTING_POINT_ITEM & FORM.SPACE_TASTE_COLLECTION

/** 테스트마다 독립된 쿼리 캐시와 폼을 만들고 선택 결과를 조회할 수 있도록 폼 메서드를 반환한다. */
export function renderForm(children: ReactNode, defaultValues: DefaultValues<Fields> = {}) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
  const { result } = renderHook(() => useForm<Fields>({ defaultValues }))
  render(
    <QueryClientProvider client={client}>
      <FormProvider {...result.current}>{children}</FormProvider>
    </QueryClientProvider>,
  )
  return result.current
}
