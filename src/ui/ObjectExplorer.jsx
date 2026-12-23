import { useMemo, useState } from 'react'
import { useStore } from '../store'

// Tab "Objects": daftar semua objek per kelompok, pilih, dan show/hide
export default function ObjectExplorer() {
  const order = useStore((s) => s.order)
  const entities = useStore((s) => s.entities)
  const selectedId = useStore((s) => s.selectedId)
  const { select, setVisible, setGroupVisible } = useStore.getState()
  const [q, setQ] = useState('')
  const [closed, setClosed] = useState({})
  const groups = useMemo(() => {
    const g = {}
    order.forEach((id) => { const e = entities[id]; if (e.name.toLowerCase().includes(q.toLowerCase())) (g[e.group] ||= []).push(e) })
    return g
  }, [order, entities, q])
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-3">
        <h2 className="mb-2 text-xs font-semibold text-slate-400">Objects ({order.length})</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari objek..." className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1 text-xs" />
      </div>
      <div className="flex-1 overflow-y-auto py-1">
        {Object.entries(groups).map(([name, items]) => {
          const allOn = items.every((e) => e.visible)
          return (
            <div key={name}>
              <div className="flex items-center justify-between px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800">
                <button className="flex-1 text-left" onClick={() => setClosed({ ...closed, [name]: !closed[name] })}>{closed[name] ? '▸' : '▾'} {name}</button>
                <button title={allOn ? 'Sembunyikan grup' : 'Tampilkan grup'} className="px-1 text-slate-400 hover:text-white" onClick={() => setGroupVisible(name, !allOn)}>{allOn ? '◉' : '○'}</button>
              </div>
              {!closed[name] && items.map((e) => (
                <div key={e.id} className={`flex items-center justify-between pl-6 pr-3 text-xs ${selectedId === e.id ? 'bg-blue-600/30 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
                  <button className={`flex-1 truncate py-1 text-left ${e.visible ? '' : 'opacity-40'}`} onClick={() => e.visible && select(e.id)}>{selectedId === e.id ? '● ' : ''}{e.name}</button>
                  <button title={e.visible ? 'Sembunyikan' : 'Tampilkan'} className="px-1 text-slate-400 hover:text-white" onClick={() => setVisible(e.id, !e.visible)}>{e.visible ? '◉' : '○'}</button>
                </div>
              ))}
            </div>
          )
        })}
        {!Object.keys(groups).length && <p className="p-3 text-xs text-slate-500">Tidak ada objek yang cocok.</p>}
      </div>
    </aside>
  )
}
