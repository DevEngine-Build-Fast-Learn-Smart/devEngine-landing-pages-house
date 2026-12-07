import { useEffect, useRef, useState } from 'react'
import { defaultFinish, money, productById, products } from '../data/catalog.ts'
import { evaluatePlannerLayout, type PlacedItem, type PlannerState } from '../lib/planner.ts'
import { useShop } from '../lib/shop.tsx'
import { Icon } from '../components/Icon.tsx'

const STORAGE_KEY = 'forme_living_planner_v1'

const ROOM_PRESETS: Record<PlannerState['roomType'], { label: string; w: number; d: number; seed: PlacedItem[] }> = {
  'living-room': {
    label: 'Living Room (420 × 500 cm)',
    w: 420,
    d: 500,
    seed: [
      { uid: 'seed-1', productId: 'soft-form-area-rug', x: 70, y: 120, rotated: false },
      { uid: 'seed-2', productId: 'arden-modular-sofa', x: 90, y: 80, rotated: false },
      { uid: 'seed-3', productId: 'noma-coffee-table', x: 162, y: 215, rotated: false },
      { uid: 'seed-4', productId: 'luma-lounge-chair', x: 295, y: 220, rotated: true },
    ],
  },
  'dining-room': {
    label: 'Dining Space (360 × 440 cm)',
    w: 360,
    d: 440,
    seed: [
      { uid: 'seed-1', productId: 'atelier-dining-table', x: 75, y: 160, rotated: false },
      { uid: 'seed-2', productId: 'ellis-dining-bench', x: 98, y: 105, rotated: false },
      { uid: 'seed-3', productId: 'vale-sideboard', x: 90, y: 20, rotated: false },
    ],
  },
  bedroom: {
    label: 'Primary Bedroom (380 × 420 cm)',
    w: 380,
    d: 420,
    seed: [
      { uid: 'seed-1', productId: 'sora-upholstered-bed', x: 94, y: 40, rotated: false },
      { uid: 'seed-2', productId: 'haven-bedside-table', x: 34, y: 46, rotated: false },
      { uid: 'seed-3', productId: 'alto-storage-bench', x: 112, y: 266, rotated: false },
    ],
  },
  'home-office': {
    label: 'Home Study (320 × 340 cm)',
    w: 320,
    d: 340,
    seed: [
      { uid: 'seed-1', productId: 'linea-writing-desk', x: 85, y: 36, rotated: false },
      { uid: 'seed-2', productId: 'kora-dining-chair', x: 132, y: 110, rotated: false },
      { uid: 'seed-3', productId: 'grid-modular-shelving', x: 20, y: 185, rotated: true },
    ],
  },
}

const DEFAULT_PLANNER: PlannerState = {
  roomType: 'living-room',
  roomWidth: ROOM_PRESETS['living-room'].w,
  roomDepth: ROOM_PRESETS['living-room'].d,
  floorTone: 'limestone',
  items: ROOM_PRESETS['living-room'].seed,
}

function loadPlannerState(): PlannerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PLANNER
    const parsed = JSON.parse(raw) as PlannerState
    if (typeof parsed.roomWidth === 'number' && Array.isArray(parsed.items)) return parsed
  } catch {
    // ignore invalid storage
  }
  return DEFAULT_PLANNER
}

export function Planner() {
  const { addMany, notify } = useShop()
  const [state, setState] = useState<PlannerState>(loadPlannerState)
  const [selectedUid, setSelectedUid] = useState<string | null>(() => state.items[0]?.uid ?? null)
  const [nextSeq, setNextSeq] = useState(1)
  const svgRef = useRef<SVGSVGElement>(null)
  const [dragging, setDragging] = useState<{ uid: string; offsetX: number; offsetY: number } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota error
    }
  }, [state])

  const safeW = Math.max(180, Math.min(900, Number.isFinite(state.roomWidth) ? state.roomWidth : 420))
  const safeD = Math.max(180, Math.min(900, Number.isFinite(state.roomDepth) ? state.roomDepth : 500))

  const evaluated = evaluatePlannerLayout(safeW, safeD, state.items)
  const selectedBox = evaluated.find((b) => b.uid === selectedUid)
  const selectedItem = state.items.find((i) => i.uid === selectedUid)

  const totalPrice = state.items.reduce((sum, item) => sum + (productById(item.productId)?.price ?? 0), 0)
  const hasWarnings = evaluated.some((b) => b.outOfBounds || b.overlapping)

  const floorFill =
    state.floorTone === 'oak' ? '#EADCC6' : state.floorTone === 'sand' ? '#E4DDD2' : '#F3EFE8'

  const clientToCm = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    const scaleX = safeW / rect.width
    const scaleY = safeD / rect.height
    return {
      x: Math.round((clientX - rect.left) * scaleX),
      y: Math.round((clientY - rect.top) * scaleY),
    }
  }

  const handlePointerDown = (e: React.PointerEvent, box: (typeof evaluated)[number]) => {
    e.stopPropagation()
    ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
    setSelectedUid(box.uid)
    const pt = clientToCm(e.clientX, e.clientY)
    setDragging({ uid: box.uid, offsetX: pt.x - box.x, offsetY: pt.y - box.y })
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const pt = clientToCm(e.clientX, e.clientY)
    const nx = Math.round((pt.x - dragging.offsetX) / 5) * 5
    const ny = Math.round((pt.y - dragging.offsetY) / 5) * 5
    setState((prev) => ({
      ...prev,
      items: prev.items.map((it) => (it.uid === dragging.uid ? { ...it, x: nx, y: ny } : it)),
    }))
  }

  const handlePointerUp = () => setDragging(null)

  const addPiece = (productId: string) => {
    const uid = `pl-${nextSeq}-${productId}`
    setNextSeq((n) => n + 1)
    setState((prev) => ({
      ...prev,
      items: [...prev.items, { uid, productId, x: 40, y: 40, rotated: false }],
    }))
    setSelectedUid(uid)
  }

  const updateSelected = (fn: (it: PlacedItem) => PlacedItem) => {
    if (!selectedUid) return
    setState((prev) => ({
      ...prev,
      items: prev.items.map((it) => (it.uid === selectedUid ? fn(it) : it)),
    }))
  }

  const removeSelected = () => {
    if (!selectedUid) return
    setState((prev) => {
      const rest = prev.items.filter((it) => it.uid !== selectedUid)
      setSelectedUid(rest[0]?.uid ?? null)
      return { ...prev, items: rest }
    })
  }

  const switchPreset = (roomType: PlannerState['roomType']) => {
    const preset = ROOM_PRESETS[roomType]
    setState({
      roomType,
      roomWidth: preset.w,
      roomDepth: preset.d,
      floorTone: state.floorTone,
      items: preset.seed,
    })
    setSelectedUid(preset.seed[0]?.uid ?? null)
  }

  const addLayoutToBag = () => {
    if (state.items.length === 0) return
    addMany(
      state.items
        .map((it) => {
          const p = productById(it.productId)
          if (!p) return null
          return { product: p, config: p.configs[0].label, finish: defaultFinish(p) }
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    )
    notify(`Added ${state.items.length} planned pieces to your bag.`)
  }

  // Planner pickable catalog (floor-standing / floor rugs — skip wall/ceiling pendants if helpful, or include all)
  const placeableProducts = products.filter((p) => p.shape !== 'pendant' && p.shape !== 'wall-light')

  return (
    <main id="main-content" className="border-b border-line bg-ivory py-10 md:py-14">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Spatial Scale Tool</p>
            <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.04] text-ink">
              2D Interactive Room Planner
            </h1>
            <p className="mt-2 max-w-2xl text-[0.92rem] text-muted">
              Set custom room dimensions in centimetres, drag furniture on the scaled floor canvas, rotate 90°, and check walkway boundaries in real time. Saved automatically in this browser.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => switchPreset(state.roomType)}
              className="border border-line bg-surface px-4 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ink hover:border-ink"
            >
              Reset Room Preset
            </button>
            <button
              type="button"
              onClick={addLayoutToBag}
              disabled={state.items.length === 0}
              className="bg-ink px-5 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.12em] text-ivory hover:bg-forest disabled:opacity-45"
            >
              Add Room ({state.items.length}) — {money(totalPrice)}
            </button>
          </div>
        </div>

        {/* Room Settings Toolbar */}
        <div className="mt-6 grid gap-4 rounded-sm border border-line bg-surface p-4 md:grid-cols-4">
          <div>
            <label htmlFor="pl-preset" className="eyebrow block">
              Room Template
            </label>
            <select
              id="pl-preset"
              value={state.roomType}
              onChange={(e) => switchPreset(e.target.value as PlannerState['roomType'])}
              className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-[0.84rem] text-ink"
            >
              {(Object.keys(ROOM_PRESETS) as Array<PlannerState['roomType']>).map((key) => (
                <option key={key} value={key}>
                  {ROOM_PRESETS[key].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pl-w" className="eyebrow block">
              Room Width (cm)
            </label>
            <input
              id="pl-w"
              type="number"
              min={180}
              max={900}
              step={10}
              value={state.roomWidth}
              onChange={(e) => setState((prev) => ({ ...prev, roomWidth: Number(e.target.value) }))}
              className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2 font-mono text-[0.86rem] text-ink"
            />
          </div>

          <div>
            <label htmlFor="pl-d" className="eyebrow block">
              Room Depth (cm)
            </label>
            <input
              id="pl-d"
              type="number"
              min={180}
              max={900}
              step={10}
              value={state.roomDepth}
              onChange={(e) => setState((prev) => ({ ...prev, roomDepth: Number(e.target.value) }))}
              className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2 font-mono text-[0.86rem] text-ink"
            />
          </div>

          <div>
            <label htmlFor="pl-floor" className="eyebrow block">
              Floor Finish
            </label>
            <select
              id="pl-floor"
              value={state.floorTone}
              onChange={(e) =>
                setState((prev) => ({ ...prev, floorTone: e.target.value as PlannerState['floorTone'] }))
              }
              className="mt-1.5 w-full rounded-sm border border-line bg-ivory px-3 py-2 text-[0.84rem] text-ink"
            >
              <option value="limestone">Warm Limestone Slab</option>
              <option value="oak">Natural White Oak Plank</option>
              <option value="sand">Soft Architectural Sand</option>
            </select>
          </div>
        </div>

        {/* Workspace Grid: Left Add Library | Center Interactive Floor Canvas | Right Inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[16rem_1fr_17rem]">
          {/* Add Pieces Palette */}
          <aside className="rounded-sm border border-line bg-surface p-4">
            <p className="eyebrow">Add Catalog Pieces</p>
            <p className="mt-1 text-[0.76rem] text-muted">Click to drop into {safeW}×{safeD} cm canvas.</p>
            <div className="mt-3 max-h-[420px] space-y-2 overflow-y-auto pr-1">
              {placeableProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addPiece(p.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-sm border border-line bg-ivory px-3 py-2 text-left text-[0.78rem] transition-colors hover:border-ink"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{p.name}</p>
                    <p className="font-mono text-[0.7rem] text-muted">
                      {p.dimensions.width}×{p.dimensions.depth} cm
                    </p>
                  </div>
                  <Icon.Plus size={13} className="shrink-0 text-forest" />
                </button>
              ))}
            </div>
          </aside>

          {/* Interactive SVG Top-Down Canvas */}
          <section aria-label="2D Room Canvas" className="rounded-sm border border-line bg-surface p-4 md:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[0.78rem]">
              <span className="font-mono font-medium text-ink">
                Floorplan: {safeW} cm × {safeD} cm (1 square = 50 cm)
              </span>
              <span
                role="status"
                className={`rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium ${
                  hasWarnings ? 'bg-clay/20 text-terracotta' : 'bg-forest/15 text-forest'
                }`}
              >
                {hasWarnings ? 'Check overlaps or wall boundaries' : 'All placed pieces fit cleanly'}
              </span>
            </div>

            <div className="mx-auto max-w-[540px] touch-none select-none overflow-hidden border border-ink bg-ivory shadow-inner">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${safeW} ${safeD}`}
                className="block h-auto w-full"
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onClick={() => setSelectedUid(null)}
              >
                <defs>
                  <pattern id="grid-50" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(31,36,33,0.08)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect x="0" y="0" width={safeW} height={safeD} fill={floorFill} />
                <rect x="0" y="0" width={safeW} height={safeD} fill="url(#grid-50)" />

                {evaluated.map((box) => {
                  const isSel = box.uid === selectedUid
                  const p = state.items.find((it) => it.uid === box.uid)
                  const prod = p ? productById(p.productId) : undefined
                  const isRug = prod?.shape === 'rug'

                  const fill =
                    box.outOfBounds || box.overlapping
                      ? 'rgba(158, 99, 70, 0.36)'
                      : isRug
                        ? 'rgba(210, 200, 185, 0.55)'
                        : isSel
                          ? 'rgba(50, 75, 63, 0.30)'
                          : 'rgba(250, 248, 245, 0.92)'
                  const stroke = box.outOfBounds || box.overlapping ? '#9E6346' : isSel ? '#324B3F' : '#1F2421'

                  return (
                    <g
                      key={box.uid}
                      onPointerDown={(e) => handlePointerDown(e, box)}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <rect
                        x={box.x}
                        y={box.y}
                        width={box.w}
                        height={box.d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSel ? 3 : 1.8}
                        strokeDasharray={isRug && !isSel ? '6 4' : undefined}
                        className={isSel ? 'planner-selected-box' : undefined}
                      />
                      <text
                        x={box.x + box.w / 2}
                        y={box.y + box.d / 2 - 4}
                        textAnchor="middle"
                        fill="#1F2421"
                        fontSize={Math.max(10, Math.min(14, safeW / 34))}
                        fontWeight="600"
                      >
                        {box.name.split(' ')[0]}
                      </text>
                      <text
                        x={box.x + box.w / 2}
                        y={box.y + box.d / 2 + 11}
                        textAnchor="middle"
                        fill="#5D645E"
                        fontSize={Math.max(8, Math.min(11, safeW / 42))}
                        fontFamily="monospace"
                      >
                        {box.w}×{box.d}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
            <p className="mt-3 text-[0.74rem] text-muted">
              Drag shapes directly on the floorplan, or select a piece to nudge in 10 cm increments or rotate 90°.
            </p>
          </section>

          {/* Right Selection & Placement Inspector */}
          <aside className="flex flex-col justify-between rounded-sm border border-line bg-surface p-4">
            {selectedBox && selectedItem ? (
              <div className="space-y-4">
                <div>
                  <p className="eyebrow">Selected Piece</p>
                  <h2 className="mt-1 font-display text-[1.35rem] font-medium text-ink">{selectedBox.name}</h2>
                  <p className="mt-1 font-mono text-[0.78rem] text-muted">
                    Footprint: {selectedBox.w} × {selectedBox.d} cm
                  </p>
                  <p className="font-mono text-[0.78rem] text-muted">
                    Position: X {selectedBox.x} cm · Y {selectedBox.y} cm
                  </p>
                </div>

                {(selectedBox.outOfBounds || selectedBox.overlapping) && (
                  <div className="rounded-sm border border-clay/40 bg-clay/10 p-3 text-[0.78rem] text-terracotta">
                    {selectedBox.outOfBounds && <p>Extends past room perimeter.</p>}
                    {selectedBox.overlapping && <p>Overlaps another furniture footprint.</p>}
                  </div>
                )}

                <div>
                  <p className="eyebrow">Nudge Position (10 cm)</p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    <span />
                    <button
                      type="button"
                      onClick={() => updateSelected((it) => ({ ...it, y: it.y - 10 }))}
                      className="border border-line bg-ivory py-1.5 text-[0.74rem] font-medium hover:border-ink"
                    >
                      Up
                    </button>
                    <span />
                    <button
                      type="button"
                      onClick={() => updateSelected((it) => ({ ...it, x: it.x - 10 }))}
                      className="border border-line bg-ivory py-1.5 text-[0.74rem] font-medium hover:border-ink"
                    >
                      Left
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSelected((it) => ({ ...it, rotated: !it.rotated }))}
                      className="border border-ink bg-ink py-1.5 text-[0.72rem] font-medium text-ivory hover:bg-forest"
                    >
                      90°
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSelected((it) => ({ ...it, x: it.x + 10 }))}
                      className="border border-line bg-ivory py-1.5 text-[0.74rem] font-medium hover:border-ink"
                    >
                      Right
                    </button>
                    <span />
                    <button
                      type="button"
                      onClick={() => updateSelected((it) => ({ ...it, y: it.y + 10 }))}
                      className="border border-line bg-ivory py-1.5 text-[0.74rem] font-medium hover:border-ink"
                    >
                      Down
                    </button>
                    <span />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeSelected}
                  className="w-full border border-line bg-ivory py-2 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-terracotta hover:border-terracotta"
                >
                  Remove From Plan
                </button>
              </div>
            ) : (
              <div className="py-6 text-[0.84rem] text-muted">
                Click any piece on the floor canvas to inspect coordinates, rotate 90°, or adjust placement.
              </div>
            )}

            <div className="mt-6 border-t border-line pt-4">
              <p className="eyebrow">Placed Summary ({evaluated.length})</p>
              <ul className="mt-2 max-h-40 space-y-1.5 overflow-y-auto text-[0.78rem]">
                {evaluated.map((b) => (
                  <li key={b.uid}>
                    <button
                      type="button"
                      onClick={() => setSelectedUid(b.uid)}
                      className={`flex w-full items-center justify-between rounded-sm px-2 py-1 text-left ${
                        b.uid === selectedUid ? 'bg-limestone font-medium text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      <span className="truncate">{b.name}</span>
                      <span className="font-mono text-[0.7rem]">
                        {b.w}×{b.d}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
