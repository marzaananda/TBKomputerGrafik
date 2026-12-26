import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'

// Placeholder potret (digambar dengan canvas) - tampil jika foto asli belum ada.
function makePlaceholder(slot, name) {
  const c = document.createElement('canvas'); c.width = 600; c.height = 800
  const g = c.getContext('2d')
  const grad = g.createLinearGradient(0, 0, 600, 800); grad.addColorStop(0, '#1e3a8a'); grad.addColorStop(1, '#0ea5e9')
  g.fillStyle = grad; g.fillRect(0, 0, 600, 800)
  g.fillStyle = 'rgba(255,255,255,0.85)'
  g.beginPath(); g.arc(300, 300, 110, 0, 7); g.fill()
  g.beginPath(); g.ellipse(300, 640, 200, 190, 0, Math.PI, 0); g.fill()
  g.fillStyle = '#fff'; g.textAlign = 'center'
  g.font = 'bold 54px sans-serif'; g.fillText(`FOTO ANGGOTA ${slot + 1}`, 300, 90)
  g.font = 'bold 48px sans-serif'; g.fillText(name || '', 300, 740)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

// Hook: memuat foto dari url; jika gagal / kosong tetap memakai placeholder.
export function usePhotoTexture(url, slot = 0, name = '') {
  const ph = useMemo(() => makePlaceholder(slot, name), [slot, name])
  const [tex, setTex] = useState(ph)
  useEffect(() => {
    setTex(ph)
    if (!url) return
    let dead = false
    new THREE.TextureLoader().load(url, (t) => { if (dead) return; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t) }, undefined, () => {})
    return () => { dead = true }
  }, [url, ph])
  return tex
}

// Tekstur strip keterangan berisi nama anggota (digambar dengan canvas)
export function useCaptionTexture(name) {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 64
    const g = c.getContext('2d')
    g.fillStyle = '#3b82f6'; g.fillRect(0, 0, 512, 64)
    g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(name, 256, 34)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
    return t
  }, [name])
}