import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useStore } from '../store'
import { VIEWS, TARGET_MIN, TARGET_MAX } from './constants'
import Room from './Room'
import Lights from './Lights'
import EntityView from './EntityView'
import Selection from './Selection'
import CameraRig from './CameraRig'

const TARGET0 = [0, 1, -1]

export default function Scene() {
  const order = useStore((s) => s.order)
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: VIEWS.reset.pos.toArray(), fov: 50, near: 0.1, far: 100 }}
      onPointerMissed={() => { if (!useStore.getState().dragging) useStore.getState().select(null) }}>
      <Lights />
      <Room />
      {order.map((id) => <EntityView key={id} id={id} />)}
      <Selection />
      {/* makeDefault: TransformControls otomatis menonaktifkan orbit saat gizmo diseret */}
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} screenSpacePanning
        minDistance={1.5} maxDistance={24} maxPolarAngle={Math.PI / 2 - 0.01} target={TARGET0}
        // batasi pusat orbit/pan di dalam ruangan agar kamera tidak menjauh dari laboratorium
        onChange={(e) => e.target.target.clamp(TARGET_MIN, TARGET_MAX)} />
      <CameraRig />
    </Canvas>
  )
}
