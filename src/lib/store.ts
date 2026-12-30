import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'
import { sfx } from './sound'

export const TOTAL = 9
const safe: StateStorage = {
  getItem: (k) => { try { return localStorage.getItem(k) } catch { return null } },
  setItem: (k, v) => { try { localStorage.setItem(k, v) } catch {} },
  removeItem: (k) => { try { localStorage.removeItem(k) } catch {} },
}
type S = {
  found: string[]; prints: number[]; muted: boolean; toast: number
  find: (id: string) => void; addPrint: (i: number) => void; toggleMute: () => void; reset: () => void
}
export const useStore = create<S>()(persist((set, get) => ({
  found: [], prints: [], muted: false, toast: 0,
  find: (id) => {
    if (get().found.includes(id)) return
    set({ found: [...get().found, id], toast: Date.now() })
    sfx(get().found.length === TOTAL ? 'win' : 'sparkle')
  },
  addPrint: (i) => set({ prints: [...get().prints.filter((x) => x !== i), i] }),
  toggleMute: () => set({ muted: !get().muted }),
  reset: () => set({ found: [], prints: [] }),
}), { name: 'buku-gina', storage: createJSONStorage(() => safe), partialize: (s) => ({ found: s.found, prints: s.prints, muted: s.muted }) as S }))
