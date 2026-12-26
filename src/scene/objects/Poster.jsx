import Part from './Part'
import { useStore } from '../../store'
import { usePhotoTexture, useCaptionTexture } from './PhotoTexture'
// Bingkai foto satu anggota: plane potret bermaterial MeshStandardMaterial dengan tekstur foto (slot 0..2).
export default function Poster({ slot = 0, name = '' }) {
  const url = useStore((s) => s.env.photoUrls[slot])
  const tex = usePhotoTexture(url, slot, name)
  const cap = useCaptionTexture(name)
  return (
    <group>
      <Part size={[1.0, 1.35, 0.04]} mat="black" />
      <mesh position={[0, 0.07, 0.022]}>
        <planeGeometry args={[0.84, 1.12]} />
        <meshStandardMaterial map={tex} roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.57, 0.023]}>
        <planeGeometry args={[0.84, 0.1]} />
        <meshStandardMaterial map={cap} roughness={0.6} />
      </mesh>
    </group>
  )
}