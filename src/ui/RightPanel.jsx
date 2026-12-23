import { useState } from 'react'
import { useStore } from '../store'
import { btn, btnOn, Num, Section } from './common'

const AXES = ['X', 'Y', 'Z']
const D2R = Math.PI / 180

// Tab Transform: properti objek terpilih
function TransformTab() {
  const id = useStore((s) => s.selectedId)
  const e = useStore((s) => (s.selectedId ? s.entities[s.selectedId] : null))
  const mode = useStore((s) => s.mode)
  const { setTransform, resetEntity, setVisible, setMode } = useStore.getState()
  if (!e) return <p className="p-4 text-xs text-slate-500">Klik sebuah objek di scene atau di daftar Objects untuk mengedit posisi, rotasi, dan skala.</p>
  const set = (key, i, v) => { const a = [...e[key]]; a[i] = v; setTransform(id, { [key]: a }) }
  return (
    <>
      <Section title="Objek terpilih">
        <p className="text-sm font-semibold text-white">{e.name}</p>
        <p className="text-xs text-slate-400">Tipe: {e.type} · Grup: {e.group}</p>
        <div className="flex gap-1">{[['translate', 'Move'], ['rotate', 'Rotate'], ['scale', 'Scale']].map(([m, l]) => <button key={m} className={mode === m ? btnOn : btn} onClick={() => setMode(m)}>{l}</button>)}</div>
      </Section>
      <Section title="Position (m)"><div className="grid grid-cols-3 gap-1">{AXES.map((a, i) => <Num key={a} label={a} step={0.1} value={e.position[i]} onChange={(v) => set('position', i, v)} />)}</div></Section>
      <Section title="Rotation (derajat)"><div className="grid grid-cols-3 gap-1">{AXES.map((a, i) => <Num key={a} label={a} step={5} value={e.rotation[i] / D2R} onChange={(v) => set('rotation', i, v * D2R)} />)}</div></Section>
      <Section title="Scale">
        <div className="grid grid-cols-3 gap-1">{AXES.map((a, i) => <Num key={a} label={a} step={0.05} min={0.05} value={e.scale[i]} onChange={(v) => set('scale', i, Math.max(0.05, v))} />)}</div>
        <label className="flex items-center gap-2 text-xs text-slate-400">Uniform
          <input type="range" min="0.2" max="3" step="0.05" value={e.scale[0]} className="flex-1" onChange={(ev) => { const v = +ev.target.value; setTransform(id, { scale: [v, v, v] }) }} />
        </label>
      </Section>
      <Section title="Aksi">
        <div className="flex gap-1">
          <button className={btn} onClick={() => resetEntity(id)}>Reset transform</button>
          <button className={btn} onClick={() => setVisible(id, false)}>Sembunyikan</button>
        </div>
      </Section>
    </>
  )
}

function LightRow({ k, label, max }) {
  const l = useStore((s) => s.lighting[k])
  const setLight = useStore.getState().setLight
  return (
    <Section title={label}>
      <label className="flex items-center gap-2 text-xs text-slate-400">Intensitas
        <input type="range" min="0" max={max} step="0.05" value={l.intensity} className="flex-1" onChange={(e) => setLight(k, { intensity: +e.target.value })} />
        <span className="w-9 text-right text-slate-200">{l.intensity.toFixed(1)}</span>
      </label>
      <label className="flex items-center gap-2 text-xs text-slate-400">Warna
        <input type="color" value={l.color} onChange={(e) => setLight(k, { color: e.target.value })} className="h-6 w-10" />
        <span className="text-slate-200">{l.color}</span>
      </label>
    </Section>
  )
}
function LightingTab() {
  const mode = useStore((s) => s.lighting.mode)
  const setDayNight = useStore.getState().setDayNight
  return (
    <>
      <Section title={`Mode: ${mode}`}>
        <div className="flex gap-1"><button className={mode === 'day' ? btnOn : btn} onClick={() => setDayNight('day')}>Day Mode</button><button className={mode === 'night' ? btnOn : btn} onClick={() => setDayNight('night')}>Night Mode</button></div>
      </Section>
      <LightRow k="ambient" label="Ambient Light" max={4} />
      <LightRow k="dir" label="Directional Light (cahaya jendela)" max={6} />
      <LightRow k="point" label="Point Light (lampu ruangan)" max={80} />
    </>
  )
}
function EnvironmentTab() {
  const env = useStore((s) => s.env)
  const setEnv = useStore.getState().setEnv
  const onFile = (e) => { const f = e.target.files?.[0]; if (f) setEnv({ photoUrl: URL.createObjectURL(f) }) }
  return (
    <>
      <Section title="Material ruangan">
        <label className="flex items-center gap-2 text-xs text-slate-400">Warna dinding <input type="color" value={env.wallColor} onChange={(e) => setEnv({ wallColor: e.target.value })} className="h-6 w-10" /></label>
        <label className="flex items-center gap-2 text-xs text-slate-400">Tint lantai keramik <input type="color" value={env.floorTint} onChange={(e) => setEnv({ floorTint: e.target.value })} className="h-6 w-10" /></label>
        <label className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" checked={env.shadows} onChange={(e) => setEnv({ shadows: e.target.checked })} /> Bayangan sinar jendela</label>
      </Section>
      <Section title="Foto kelompok (poster di dinding kiri)">
        <p className="text-xs text-slate-400">Pilih foto (rasio 3:2 paling pas), atau taruh file di <code>public/photos/group.jpg</code>.</p>
        <input type="file" accept="image/*" onChange={onFile} className="w-full text-xs text-slate-300 file:mr-2 file:rounded file:border-0 file:bg-slate-700 file:px-2 file:py-1 file:text-slate-100" />
        <button className={btn} onClick={() => setEnv({ photoUrl: '/photos/group.jpg' })}>Kembali ke default</button>
      </Section>
    </>
  )
}

export default function RightPanel() {
  const [tab, setTab] = useState('transform')
  const tabs = [['transform', 'Transform'], ['lighting', 'Lighting'], ['environment', 'Environment']]
  return (
    <aside className="flex w-72 shrink-0 flex-col border-l border-slate-800 bg-slate-900">
      <div className="flex border-b border-slate-800">
        {tabs.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`flex-1 py-2.5 text-xs font-medium ${tab === k ? 'border-b-2 border-blue-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}>{l}</button>)}
      </div>
      <div className="flex-1 overflow-y-auto">
        {tab === 'transform' && <TransformTab />}
        {tab === 'lighting' && <LightingTab />}
        {tab === 'environment' && <EnvironmentTab />}
      </div>
    </aside>
  )
}
