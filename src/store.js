import { create } from 'zustand'
import { buildEntities } from './scene/layout'

// Preset pencahayaan. Day = terang & putih, Night = lampu ruangan jadi sumber utama.
const PRESETS = {
  day: { ambient: { intensity: 1.4, color: '#ffffff' }, dir: { intensity: 3, color: '#fff4e0' }, point: { intensity: 14, color: '#ffffff' }, bg: '#cfe6ff' },
  night: { ambient: { intensity: 0.15, color: '#5b6aa8' }, dir: { intensity: 0.2, color: '#6a7cff' }, point: { intensity: 32, color: '#ffe9c8' }, bg: '#04060c' },
}
const clone = (o) => JSON.parse(JSON.stringify(o))
export const DEFAULT_PHOTOS = ['/photos/anggota2.jpg', '/photos/anggota1.jpeg', '/photos/anggota3.jpeg']
const ENV0 = { wallColor: '#f1f5f9', floorTint: '#ffffff', shadows: true, photoUrls: DEFAULT_PHOTOS }
const toMap = (list) => Object.fromEntries(list.map((e) => [e.id, e]))

// Registry objek Three.js per id (dipakai TransformControls & highlight)
export const registry = {}

const initial = buildEntities()

export const useStore = create((set, get) => ({
  entities: toMap(initial),
  order: initial.map((e) => e.id),
  selectedId: null, hoveredId: null, dragging: false, mode: 'translate',
  select: (id) => set({ selectedId: id }),
  hover: (id) => set({ hoveredId: id }),
  setMode: (mode) => set({ mode }),
  setDragging: (dragging) => set({ dragging }),

  // Transformasi hanya mengubah entitas dengan id tertentu
  setTransform: (id, t) => set((s) => ({ entities: { ...s.entities, [id]: { ...s.entities[id], ...t } } })),
  resetEntity: (id) => set((s) => {
    const e = s.entities[id]
    return { entities: { ...s.entities, [id]: { ...e, position: [...e.initial.position], rotation: [...e.initial.rotation], scale: [...e.initial.scale] } } }
  }),
  setVisible: (id, v) => set((s) => ({
    entities: { ...s.entities, [id]: { ...s.entities[id], visible: v } },
    selectedId: !v && s.selectedId === id ? null : s.selectedId,
  })),
  setGroupVisible: (group, v) => set((s) => {
    const entities = { ...s.entities }
    s.order.forEach((id) => { if (entities[id].group === group) entities[id] = { ...entities[id], visible: v } })
    return { entities, selectedId: !v && s.selectedId && entities[s.selectedId].group === group ? null : s.selectedId }
  }),

  lighting: { mode: 'day', ...clone(PRESETS.day) },
  setLight: (key, patch) => set((s) => ({ lighting: { ...s.lighting, mode: 'custom', [key]: { ...s.lighting[key], ...patch } } })),
  setDayNight: (mode) => set({ lighting: { mode, ...clone(PRESETS[mode]) } }),

  env: { ...ENV0 },
  setEnv: (patch) => set((s) => ({ env: { ...s.env, ...patch } })),

  cameraCmd: null,
  requestCamera: (name) => set({ cameraCmd: { name, t: Date.now() } }),

  // Reset semua: transformasi objek, pencahayaan, environment, kamera
  resetAll: () => {
    set({ entities: toMap(buildEntities()), selectedId: null, hoveredId: null, lighting: { mode: 'day', ...clone(PRESETS.day) }, env: { ...ENV0 } })
    get().requestCamera('reset')
  },
}))
