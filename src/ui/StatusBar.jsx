import { useStore } from '../store'
export default function StatusBar() {
  const sel = useStore((s) => (s.selectedId ? s.entities[s.selectedId].name : null))
  const hov = useStore((s) => (s.hoveredId ? s.entities[s.hoveredId].name : null))
  return (
    <footer className="flex h-8 shrink-0 items-center justify-between gap-4 border-t border-slate-800 bg-slate-900 px-4 text-xs text-slate-400">
      <span className="truncate">Putar: drag kiri · Pan: drag kanan · Zoom: scroll · Gizmo: W / E / R · Batal pilih: Esc</span>
      <span className="shrink-0">{sel ? <b className="text-cyan-300">Dipilih: {sel}</b> : 'Tidak ada objek dipilih'}{hov && hov !== sel ? ` · Hover: ${hov}` : ''}</span>
    </footer>
  )
}
