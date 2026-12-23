import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { TransformControls, Html } from '@react-three/drei'
import { useStore, registry } from '../store'

// Kotak outline di sekeliling objek (cyan = terpilih, kuning = hover)
function Highlight({ id, color }) {
  const helper = useMemo(() => {
    const h = new THREE.BoxHelper(new THREE.Object3D(), color)
    h.material.depthTest = false; h.renderOrder = 999; h.frustumCulled = false
    return h
  }, [color])
  useFrame(() => { const o = registry[id]; if (o) helper.setFromObject(o) })
  return <primitive object={helper} />
}

// Label nama objek yang mengikuti bagian atas objek terpilih
function NameLabel({ id }) {
  const ref = useRef()
  const name = useStore((s) => s.entities[id].name)
  const box = useMemo(() => new THREE.Box3(), [])
  useFrame(() => {
    const o = registry[id]; if (!o || !ref.current) return
    box.setFromObject(o)
    ref.current.position.set((box.min.x + box.max.x) / 2, box.max.y + 0.2, (box.min.z + box.max.z) / 2)
  })
  return (
    <group ref={ref}>
      <Html center style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded bg-cyan-500 px-2 py-0.5 text-xs font-semibold text-slate-950 shadow">{name}</div>
      </Html>
    </group>
  )
}

export default function Selection() {
  const selectedId = useStore((s) => s.selectedId)
  const hoveredId = useStore((s) => s.hoveredId)
  const mode = useStore((s) => s.mode)
  const { setTransform, setDragging } = useStore.getState()
  const obj = selectedId ? registry[selectedId] : null

  // Salin transform dari objek Three.js ke store (hanya untuk objek terpilih)
  const commit = () => {
    const o = registry[selectedId]; if (!o) return
    setTransform(selectedId, { position: o.position.toArray(), rotation: [o.rotation.x, o.rotation.y, o.rotation.z], scale: o.scale.toArray() })
  }
  return (
    <>
      {hoveredId && hoveredId !== selectedId && <Highlight id={hoveredId} color="#fbbf24" />}
      {obj && (
        <>
          <Highlight id={selectedId} color="#22d3ee" />
          <NameLabel id={selectedId} />
          <TransformControls key={selectedId} object={obj} mode={mode} size={0.8}
            onMouseDown={() => setDragging(true)}
            onMouseUp={() => { commit(); setTimeout(() => setDragging(false), 150) }}
            onObjectChange={commit} />
        </>
      )}
    </>
  )
}
