import { useStore } from '../store'
import { btn, btnOn } from './common'
// Overlay kecil di pojok viewport: kamera, mode siang/malam, mode gizmo
export default function ViewButtons() {
  const { requestCamera, setDayNight, setMode } = useStore.getState()
  const mode = useStore((s) => s.mode)
  const dn = useStore((s) => s.lighting.mode)
  return (
    <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-2">
      <div className="pointer-events-auto flex gap-1 rounded-md bg-slate-900/85 p-1">
        <button className={btn} onClick={() => requestCamera('front')}>Front View</button>
        <button className={btn} onClick={() => requestCamera('top')}>Top View</button>
        <button className={btn} onClick={() => requestCamera('reset')}>Reset Camera</button>
      </div>
      <div className="pointer-events-auto flex gap-1 rounded-md bg-slate-900/85 p-1">
        <button className={dn === 'day' ? btnOn : btn} onClick={() => setDayNight('day')}>Day Mode</button>
        <button className={dn === 'night' ? btnOn : btn} onClick={() => setDayNight('night')}>Night Mode</button>
      </div>
      <div className="pointer-events-auto flex gap-1 rounded-md bg-slate-900/85 p-1">
        {[['translate', 'Move (W)'], ['rotate', 'Rotate (E)'], ['scale', 'Scale (R)']].map(([m, l]) => (
          <button key={m} className={mode === m ? btnOn : btn} onClick={() => setMode(m)}>{l}</button>
        ))}
      </div>
    </div>
  )
}
