// The three external books are big, so each one is downloaded only when it is first opened.
import { useEffect, useState } from 'react'

export const BOOK_UNITS = { sheet: [1, 2, 3, 4], elite: [1, 2, 3, 4], diamond: [1, 2, 3, 4, 5] }

const loaders = {
  sheet: () => import('./data/sheet.js').then((m) => m.sheet),
  elite: () => import('./data/elite.js').then((m) => m.elite),
  diamond: () => import('./data/diamond.js').then((m) => m.diamond),
}
const ready = {}
const pending = {}

export function loadBook(id) {
  if (ready[id]) return Promise.resolve(ready[id])
  if (!pending[id]) pending[id] = loaders[id]().then((d) => (ready[id] = d))
  return pending[id]
}

export function useBook(id) {
  const [data, setData] = useState(() => ready[id] || null)
  useEffect(() => {
    let alive = true
    if (!id) return
    if (ready[id]) setData(ready[id])
    else loadBook(id).then((d) => alive && setData(d))
    return () => {
      alive = false
    }
  }, [id])
  return data
}

export function useBooks(ids) {
  const [data, setData] = useState(() => (ids.every((i) => ready[i]) ? Object.fromEntries(ids.map((i) => [i, ready[i]])) : null))
  useEffect(() => {
    let alive = true
    Promise.all(ids.map(loadBook)).then((list) => alive && setData(Object.fromEntries(ids.map((i, k) => [i, list[k]]))))
    return () => {
      alive = false
    }
  }, [ids.join(',')]) // eslint-disable-line react-hooks/exhaustive-deps
  return data
}
