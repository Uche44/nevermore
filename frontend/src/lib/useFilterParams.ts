import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { FilterParams } from './schemas'
import { parseFilterParams, serializeFilterParams } from './urlParams'

/** Filter state lives in the URL query string. */
export function useFilterParams(): [FilterParams, (next: FilterParams) => void] {
  const [sp, setSp] = useSearchParams()
  const key = sp.toString()
  const params = useMemo(() => parseFilterParams(key), [key])
  const set = useCallback(
    (next: FilterParams) => setSp(new URLSearchParams(serializeFilterParams(next)), { replace: true }),
    [setSp],
  )
  return [params, set]
}
