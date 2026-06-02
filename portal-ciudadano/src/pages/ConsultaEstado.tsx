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

const MOCK_SOLICITUDES: Record<string, EstadoSolicitud> = {
  'PET-2026-1234': {
    radicado: 'PET-2026-1234',
    tipo: 'Derecho de petición',
    asunto: 'Solicitud de información sobre proceso judicial',
    estado: 'En proyección',
    fechaRadicado: '2026-05-15',
    fechaLimite: '2026-06-05',
    vencida: false,
    historial: [
      { fecha: '2026-05-15', estado: 'Recibida', descripcion: 'Solicitud radicada y registrada en el sistema.' },
      { fecha: '2026-05-16', estado: 'Asignada', descripcion: 'Solicitud asignada a funcionario responsable.' },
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
      { fecha: '2026-04-10', estado: 'Recibida', descripcion: 'Tutela radicada.' },
      { fecha: '2026-04-11', estado: 'Asignada', descripcion: 'Asignada a Sala de Casación Civil.' },
      { fecha: '2026-04-15', estado: 'En revisión', descripcion: 'En revisión por el aprobador.' },
      { fecha: '2026-04-18', estado: 'Firmada', descripcion: 'Respuesta firmada digitalmente.' },
      { fecha: '2026-04-20', estado: 'Gestionada', descripcion: 'Notificación enviada al solicitante.' },
    ],
  },
}

const ESTADO_CONFIG: Record<string, { color: string; icon: React.ReactNode }> = {
  'Recibida':       { color: 'text-gray-600 bg-gray-100',   icon: <Clock size={14} /> },
  'Asignada':       { color: 'text-blue-700 bg-blue-100',   icon: <ArrowRight size={14} /> },
  'En proyección':  { color: 'text-amber-700 bg-amber-100', icon: <Clock size={14} /> },
  'En revisión':    { color: 'text-purple-700 bg-purple-100', icon: <Clock size={14} /> },
  'Firmada':        { color: 'text-indigo-700 bg-indigo-100', icon: <CheckCircle size={14} /> },
  'Gestionada':     { color: 'text-green-700 bg-green-100', icon: <CheckCircle size={14} /> },
  'Trasladada':     { color: 'text-orange-700 bg-orange-100', icon: <ArrowRight size={14} /> },
}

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
    await new Promise(r => setTimeout(r, 800))

    const encontrado = MOCK_SOLICITUDES[key] ?? null
    setResultado(encontrado ? encontrado : 'not-found')
    setBuscando(false)
  }

  const cfg = resultado && resultado !== 'not-found'
    ? ESTADO_CONFIG[resultado.estado] ?? { color: 'text-gray-600 bg-gray-100', icon: <Clock size={14} /> }
    : null

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[--inst-azul]">Consultar estado de solicitud</h1>
        <p className="text-sm text-[--text-muted] mt-1">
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
          className="flex-1 border border-[--border] rounded-lg px-4 py-2.5 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul] uppercase tracking-widest placeholder:normal-case placeholder:tracking-normal"
        />
        <button
          type="submit"
          disabled={buscando}
          className="flex items-center gap-2 bg-[--inst-azul] hover:bg-[--inst-azul-claro] disabled:opacity-60 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
        >
          {buscando
            ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            : <Search size={16} />}
          Buscar
        </button>
      </form>

      {/* No encontrado */}
      {resultado === 'not-found' && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
          <AlertCircle size={18} className="text-[--inst-rojo] mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-[--inst-rojo]">Radicado no encontrado</p>
            <p className="text-xs text-red-600 mt-0.5">
              Verifique que el número esté escrito correctamente. Si el problema persiste, comuníquese con la Secretaría General.
            </p>
          </div>
        </div>
      )}

      {/* Resultado */}
      {resultado && resultado !== 'not-found' && cfg && (
        <div className="bg-[--surface] border border-[--border] rounded-xl overflow-hidden shadow-sm">
          {/* Cabecera del resultado */}
          <div className="bg-[--inst-azul] px-5 py-4 text-white space-y-1">
            <p className="text-xs text-white/70 uppercase tracking-widest">Radicado</p>
            <p className="text-xl font-bold tracking-wider">{resultado.radicado}</p>
            <p className="text-sm text-white/80">{resultado.tipo}</p>
          </div>

          <div className="p-5 space-y-4">
            {/* Estado actual */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[--text-muted]">Estado actual</span>
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color}`}>
                {cfg.icon}
                {resultado.estado}
              </span>
            </div>

            <div className="text-sm text-[--text]">
              <span className="text-[--text-muted]">Asunto: </span>
              {resultado.asunto}
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-[--text-muted] text-xs">Fecha de radicado</p>
                <p className="font-medium">{resultado.fechaRadicado}</p>
              </div>
              <div>
                <p className="text-[--text-muted] text-xs">Fecha límite de respuesta</p>
                <p className={`font-medium ${resultado.vencida ? 'text-[--inst-rojo]' : ''}`}>
                  {resultado.fechaLimite}
                  {resultado.vencida && ' · Vencida'}
                </p>
              </div>
            </div>

            {/* Historial */}
            <div>
              <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-wide mb-3">
                Historial de trámite
              </p>
              <ol className="relative border-l border-[--border] space-y-4 ml-2">
                {resultado.historial.map((h, i) => {
                  const hcfg = ESTADO_CONFIG[h.estado] ?? { color: 'text-gray-600 bg-gray-100', icon: null }
                  return (
                    <li key={i} className="ml-4">
                      <div className={`absolute -left-1.5 w-3 h-3 rounded-full border-2 border-white ${i === resultado.historial.length - 1 ? 'bg-[--inst-azul]' : 'bg-[--border]'}`} />
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${hcfg.color}`}>
                          {h.estado}
                        </span>
                        <span className="text-xs text-[--text-muted]">{h.fecha}</span>
                      </div>
                      <p className="text-xs text-[--text-muted]">{h.descripcion}</p>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Ayuda */}
      {!resultado && (
        <div className="text-xs text-[--text-muted] bg-[--surface] border border-[--border] rounded-xl p-4 space-y-1">
          <p className="font-medium text-[--text]">¿Cómo encontrar su número de radicado?</p>
          <p>• Revise el correo electrónico de confirmación que le enviamos al radicar.</p>
          <p>• El formato es: <strong>TIPO-AÑO-NÚMERO</strong> (ej: PET-2026-1234).</p>
          <p>• Si no lo recuerda, comuníquese con la Secretaría General al <strong>018000 910615</strong>.</p>
        </div>
      )}
    </div>
  )
}
