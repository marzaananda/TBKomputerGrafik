// Data awal semua objek. Setiap workstation = 6 objek terpisah (meja, kursi, monitor, keyboard, mouse, CPU)
// yang dibuat oleh fungsi reusable workstation() sehingga masing-masing bisa dipilih & ditransformasi sendiri.
const mk = (id, name, type, group, position, rotY = 0, props = {}) => ({
  id, name, type, group, position, rotation: [0, rotY, 0], scale: [1, 1, 1], visible: true, props,
  initial: { position: [...position], rotation: [0, rotY, 0], scale: [1, 1, 1] },
})

function workstation(key, label, x, y, z, rotY = 0, deskW = 1.4, deskD = 0.7) {
  const c = Math.cos(rotY), s = Math.sin(rotY)
  // ubah koordinat lokal workstation -> dunia (memperhitungkan rotasi Y)
  const P = (lx, ly, lz) => [x + lx * c + lz * s, y + ly, z - lx * s + lz * c]
  return [
    mk(`${key}-desk`, `${label} - Meja`, 'desk', label, P(0, 0, 0), rotY, { w: deskW, d: deskD }),
    mk(`${key}-chair`, `${label} - Kursi`, 'chair', label, P(0, 0, 0.95), rotY),
    mk(`${key}-monitor`, `${label} - Monitor`, 'monitor', label, P(0, 0.75, -0.12), rotY),
    mk(`${key}-keyboard`, `${label} - Keyboard`, 'keyboard', label, P(0, 0.75, 0.12), rotY),
    mk(`${key}-mouse`, `${label} - Mouse`, 'mouse', label, P(deskW * 0.29, 0.75, 0.12), rotY),
    mk(`${key}-cpu`, `${label} - CPU`, 'cpu', label, P(-deskW * 0.32, 0, -0.05), rotY),
  ]
}

export function buildEntities() {
  const list = []
  const xs = [-3.6, 0, 3.6], zs = [-2.0, 1.3, 4.6]
  let n = 1
  zs.forEach((z) => xs.forEach((x) => { list.push(...workstation(`pc${n}`, `PC ${n}`, x, 0, z)); n++ }))
  // Meja pengajar di atas panggung (menghadap siswa, jadi diputar 180 derajat)
  list.push(...workstation('teacher', 'Meja Pengajar', 0, 0.15, -5.4, Math.PI, 1.8, 0.8))
  const R = 'Ruangan'
  list.push(
    mk('whiteboard', 'Papan Tulis', 'whiteboard', R, [0, 1.8, -6.965]),
    mk('projector', 'Proyektor', 'projector', R, [0, 3.0, 0.6]),
    mk('shelf1', 'Rak Penyimpanan 1', 'shelf', R, [-5.78, 0, 2.4], Math.PI / 2),
    mk('shelf2', 'Rak Penyimpanan 2', 'shelf', R, [-5.78, 0, 3.7], Math.PI / 2),
    mk('plant1', 'Tanaman Hias 1', 'plant', R, [-5.3, 0, -6.3]),
    mk('plant2', 'Tanaman Hias 2', 'plant', R, [5.3, 0, -6.3]),
    mk('plant3', 'Tanaman Hias 3', 'plant', R, [5.3, 0, 5.4]),
    mk('door', 'Pintu Masuk', 'door', R, [4.6, 0, 6.96], Math.PI),
    mk('window', 'Jendela', 'window', R, [5.96, 1.8, 0], -Math.PI / 2),
    mk('door', 'Pintu Masuk', 'door', R, [4.6, 0, 6.96], Math.PI),
    mk('window', 'Jendela', 'window', R, [5.96, 1.8, 0], -Math.PI / 2),
  )
  // Tiga bingkai foto anggota, sejajar di dinding kiri (jarak 1,2 m)
  const members = ['Marza', 'Arfan', 'Reyniota']
  members.forEach((name, i) => list.push(
    mk(`frame${i + 1}`, `Foto Anggota ${i + 1} - ${name}`, 'poster', 'Foto Anggota', [-5.97, 1.9, -3.6 + i * 1.2], Math.PI / 2, { slot: i, name }),
  ))
  return list
}
