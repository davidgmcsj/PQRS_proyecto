import { useState } from 'react'
import { Search, Clock, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

interface EstadoSolicitud {
  radicado: string
  tipo: string
  asunto: string
  estado: string
  fechaRadicado: string
  fechaLimite: string
  vencida: boolean
  historial: { fecha: string; estado: string; descripcion: string }[]
}

const MOCK: Record<string, EstadoSolicitud> = {
  'PET-2026-1234': {
    radicado: 'PET-2026-1234',
    tipo: 'Derecho de petición',
    asunto: 'Solicitud de información sobre proceso judicial',
    estado: 'En proyección',
    fechaRadicado: '2026-05-15',
    fechaLimite: '2026-06-05',
    vencida: false,
    historial: [
      { fecha: '2026-05-15', estado: 'Recibida',      descripcion: 'Solicitud radicada y registrada en el sistema.' },
      { fecha: '2026-05-16', estado: 'Asignada',      descripcion: 'Asignada a funcionario responsable.' },
      { fecha: '2026-05-20', estado: 'En proyección', descripcion: 'El funcionario está redactando la respuesta.' },
    ],
  },
  'TUT-2026-0018': {
    radicado: 'TUT-2026-0018',
    tipo: 'Tutela',
    asunto: 'Acción de tutela por vulneración de derecho fundamental',
    estado: 'Gestionada',
    fechaRadicado: '2026-04-10',
    fechaLimite: '2026-04-24',
    vencida: false,
    historial: [
      { fecha: '2026-04-10', estado: 'Recibida',    descripcion: 'Tutela radicada.' },
      { fecha: '2026-04-11', estado: 'Asignada',    descripcion: 'Asignada a Sala de Casación Civil.' },
      { fecha: '2026-04-15', estado: 'En revisión', descripcion: 'En revisión por el aprobador.' },
      { fecha: '2026-04-18', estado: 'Firmada',     descripcion: 'Respuesta firmada digitalmente.' },
      { fecha: '2026-04-20', estado: 'Gestionada',  descripcion: 'Notificación enviada al solicitante.' },
    ],
  },
}

const ESTADO_BADGE: Record<string, { bg: string; color: string }> = {
  'Recibida':      { bg: 'var(--surface3)',    color: 'var(--subtle)' },
  'Asignada':      { bg: 'var(--warning-dim)', color: '#92660a' },
  'En proyección': { bg: '#dbeafe',            color: '#1d4ed8' },
  'En revisión':   { bg: '#ede9fe',            color: '#6d28d9' },
  'Firmada':       { bg: '#e0e7ff',            color: '#4338ca' },
  'Gestionada':    { bg: 'var(--success-dim)', color: 'var(--success)' },
  'Trasladada':    { bg: 'var(--surface3)',    color: 'var(--muted)' },
}

const inputClass =
  'flex-1 px-3 py-2 rounded-lg text-sm outline-none border transition-colors ' +
  'bg-[var(--bg)] border-[var(--border)] text-[var(--text)] ' +
  'placeholder:text-[var(--muted)] focus:border-[var(--inst-azul)] uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal'

export default function ConsultaEstado() {
  const [radicado, setRadicado] = useState('')
  const [resultado, setResultado] = useState<EstadoSolicitud | null | 'not-found'>(null)
  const [buscando, setBuscando] = useState(false)

  const handleBuscar = async (e: React.FormEvent) => {
    e.preventDefault()
    const key = radicado.trim().toUpperCase()
    if (!key) { toast.error('Ingrese el número de radicado.'); return }
    setBuscando(true)
    setResultado(null)
    await new Promise(r => setTimeout(r, 700))
    setResultado(MOCK[key] ?? 'not-found')
    setBuscando(false)
  }

  return (
    <div className="max-w-xl mx-auto space-y-5">

      <div>
        <h1 className="text-base font-semibold" style={{ color: 'var(--text)' }}>Consultar estado de solicitud</h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
          Ingrese el número de radicado que recibió al presentar su solicitud.
        </p>
      </div>

      {/* Buscador */}
      <form onSubmit={handleBuscar} className="flex gap-2">
        <input
          type="text"
          value={radicado}
          onChange={e => setRadicado(e.target.value)}
          placeholder="Ej: PET-2026-1234"
          className={inputClass}
        />
        <button
          type="submit"
          disabled={buscando}
          className="flex items-center gap-2 text-white font-medium px-4 py-2 rounded-lg text-sm transition-opacity hover:opacity-85 disabled:opacity-60"
          style={{ backgroundColor: 'var(--inst-azul)' }}
        >
          {buscando
            ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            : <Search size={15} />}
          Buscar
        </button>
      </form>

      {/* No encontrado */}
      {resultado === 'not-found' && (
        <div
          className="flex items-start gap-3 rounded-xl p-4"
          style={{ backgroundColor: 'var(--danger-dim)', border: '1px solid #fca5a5' }}
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--inst-rojo)' }} />
          <div>
            <p className="text-sm font-medium" style={{ color: 'var(--inst-rojo)' }}>Radicado no encontrado</p>
            <p className="text-xs mt-0.5" style={{ color: '#b91c1c' }}>
              Verifique que el número esté escrito correctamente. Si el problema persiste,
              comuníquese con la Secretaría General.
            </p>
          </div>
        </div>
      )}

      {/* Resultado */}
      {resultado && resultado !== 'not-found' && (() => {
        const badge = ESTADO_BADGE[resultado.estado] ?? { bg: 'var(--surface3)', color: 'var(--subtle)' }
        return (
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden">

            {/* Cabecera azul */}
            <div className="px-5 py-4 text-white space-y-0.5" style={{ backgroundColor: 'var(--inst-azul)' }}>
              <p className="text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.6)' }}>Radicado</p>
              <p className="text-xl font-bold tracking-wider">{resultado.radicado}</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>{resultado.tipo}</p>
            </div>

            <div className="p-5 space-y-4">

              {/* Estado + asunto */}
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: 'var(--text2)' }}>Estado actual</span>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: badge.bg, color: badge.color }}
                >
                  {resultado.estado === 'Gestionada' ? <CheckCircle size={12} /> : <Clock size={12} />}
                  {resultado.estado}
                </span>
              </div>

              <p className="text-xs" style={{ color: 'var(--text2)' }}>
                <span style={{ color: 'var(--muted)' }}>Asunto: </span>
                {resultado.asunto}
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Fecha de radicado',        value: resultado.fechaRadicado, danger: false },
                  { label: 'Fecha límite de respuesta', value: resultado.fechaLimite,  danger: resultado.vencida },
                ].map(({ label, value, danger }) => (
                  <div
                    key={label}
                    className="rounded-lg px-3 py-2.5"
                    style={{ backgroundColor: 'var(--surface2)', border: '1px solid var(--border)' }}
                  >
                    <p className="text-[11px]" style={{ color: 'var(--muted)' }}>{label}</p>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: danger ? 'var(--inst-rojo)' : 'var(--text)' }}>
                      {value}{danger && ' · Vencida'}
                    </p>
                  </div>
                ))}
              </div>

              {/* Historial */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: 'var(--text2)' }}>
                  Historial de trámite
                </p>
                <ol className="relative ml-2 space-y-4" style={{ borderLeft: '1px solid var(--border)' }}>
                  {resultado.historial.map((h, i) => {
                    const hbadge = ESTADO_BADGE[h.estado] ?? { bg: 'var(--surface3)', color: 'var(--subtle)' }
                    const isLast = i === resultado.historial.length - 1
                    return (
                      <li key={i} className="ml-4">
                        <div
                          className="absolute -left-1.5 w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: isLast ? 'var(--inst-azul)' : 'var(--border2)',
                            border: '2px solid var(--surface)',
                          }}
                        />
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: hbadge.bg, color: hbadge.color }}
                          >
                            <ArrowRight size={10} />
                            {h.estado}
                          </span>
                          <span className="text-xs" style={{ color: 'var(--muted)' }}>{h.fecha}</span>
                        </div>
                        <p className="text-xs" style={{ color: 'var(--subtle)' }}>{h.descripcion}</p>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          </div>
        )
      })()}

      {/* Ayuda cuando no hay búsqueda */}
      {!resultado && (
        <div
          className="rounded-xl px-4 py-4 space-y-1.5"
          style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>¿Cómo encontrar su número de radicado?</p>
          {[
            'Revise el correo electrónico de confirmación que le enviamos al radicar.',
            'El formato es: TIPO-AÑO-NÚMERO (ej: PET-2026-1234).',
            'Si no lo recuerda, comuníquese con la Secretaría General al 018000 910615.',
          ].map(txt => (
            <p key={txt} className="text-xs flex gap-1.5" style={{ color: 'var(--subtle)' }}>
              <span style={{ color: 'var(--inst-amarillo)', fontWeight: 'bold' }}>•</span>
              {txt}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
