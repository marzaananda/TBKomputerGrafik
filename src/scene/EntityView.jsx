import { memo, useLayoutEffect, useRef } from 'react'
import { useStore, registry } from '../store'
import { COMPONENTS } from './objects'

// Membungkus satu objek: menerapkan transform dari store, klik/hover, dan mendaftarkan group ke registry.
function EntityView({ id }) {
  const e = useStore((s) => s.entities[id])
  const ref = useRef()
  useLayoutEffect(() => { registry[id] = ref.current; return () => { delete registry[id] } }, [id])
  const Comp = COMPONENTS[e.type]
  const { select, hover } = useStore.getState()
  return (
    <group
      ref={ref} position={e.position} rotation={e.rotation} scale={e.scale} visible={e.visible}
      onClick={(ev) => {
        ev.stopPropagation()
        // abaikan klik yang merupakan akhir drag kamera / gizmo
        if (useStore.getState().dragging || ev.delta > 5) return
        select(id)
      }}
      onPointerOver={(ev) => { ev.stopPropagation(); hover(id); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { hover(null); document.body.style.cursor = 'auto' }}
    >
      <Comp {...e.props} />
    </group>
  )
}
export default memo(EntityView)
