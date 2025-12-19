
import { create } from 'zustand'

type State = {
  selectedAppId: string | null
  selectedNodeId: string | null
  isMobilePanelOpen: boolean
  activeInspectorTab: string
  setApp: (id: string) => void
  setNode: (id: string | null) => void
  togglePanel: (v: boolean) => void
  setTab: (t: string) => void
}

export const useAppStore = create<State>((set) => ({
  selectedAppId: 'app-1',
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  setApp: (id) => set({ selectedAppId: id, selectedNodeId: null }),
  setNode: (id) => set({ selectedNodeId: id }),
  togglePanel: (v) => set({ isMobilePanelOpen: v }),
  setTab: (t) => set({ activeInspectorTab: t })
}))
