import { useEffect } from 'react'
import { useStore } from './store'
import Scene from './scene/Scene'
import Navbar from './ui/Navbar'
import ObjectExplorer from './ui/ObjectExplorer'
import RightPanel from './ui/RightPanel'
import ViewButtons from './ui/ViewButtons'
import StatusBar from './ui/StatusBar'

export default function App() {
  // Shortcut: W/E/R = move/rotate/scale, Esc = batal pilih
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
      const { setMode, select } = useStore.getState()
      const k = e.key.toLowerCase()
      if (k === 'w') setMode('translate'); else if (k === 'e') setMode('rotate'); else if (k === 'r') setMode('scale'); else if (k === 'escape') select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="flex h-full w-full flex-col bg-slate-950 text-slate-200">
      <Navbar />
      <div className="flex min-h-0 flex-1">
        <ObjectExplorer />
        <main className="relative min-w-0 flex-1"><Scene /><ViewButtons /></main>
        <RightPanel />
      </div>
      <StatusBar />
    </div>
  )
}
