import { useStore } from '../store'
import { btn } from './common'
export default function Navbar() {
  const resetAll = useStore((s) => s.resetAll)
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-4">
      <div className="flex items-baseline gap-3">
        <h1 className="text-sm font-semibold text-white">Computer Laboratory 3D</h1>
        <span className="hidden text-xs text-slate-400 sm:inline">Interactive Virtual Lab</span>
      </div>
      <button className={btn} onClick={resetAll} title="Kembalikan objek, cahaya, environment, dan kamera">Reset semua</button>
    </header>
  )
}
