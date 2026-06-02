import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ChevronLeft, Send, Upload, X } from 'lucide-react'

const TIPOS = [
  { value: 'PET', label: 'Derecho de petición (15 días hábiles)' },
  { value: 'TUT', label: 'Tutela (10 días hábiles)' },
  { value: 'QJA', label: 'Queja (15 días hábiles)' },
  { value: 'REC', label: 'Reclamo (15 días hábiles)' },
  { value: 'SUG', label: 'Sugerencia (30 días hábiles)' },
  { value: 'INF', label: 'Solicitud de información (15 días hábiles)' },
]

const CANALES = [
  { value: 'Portal', label: 'Portal web (este formulario)' },
  { value: 'Email',  label: 'Correo electrónico' },
]

interface FormData {
  tipo: string
  asunto: string
  descripcion: string
  nombre: string
  tipoDoc: string
  numeroDoc: string
  email: string
  telefono: string
  canal: string
}

const INITIAL: FormData = {
  tipo: '',
  asunto: '',
  descripcion: '',
  nombre: '',
  tipoDoc: 'CC',
  numeroDoc: '',
  email: '',
  telefono: '',
  canal: 'Portal',
}

export default function NuevaSolicitud() {
  const navigate = useNavigate()
  const [form, setForm] = useState<FormData>(INITIAL)
  const [archivos, setArchivos] = useState<File[]>([])
  const [enviando, setEnviando] = useState(false)
  const [radicado, setRadicado] = useState<string | null>(null)

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleArchivos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const validos = files.filter(f => f.size <= 10 * 1024 * 1024)
    if (validos.length < files.length) toast.error('Algunos archivos superan 10 MB y fueron omitidos.')
    setArchivos(prev => [...prev, ...validos].slice(0, 5))
  }

  const removeFile = (idx: number) =>
    setArchivos(prev => prev.filter((_, i) => i !== idx))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.tipo || !form.asunto || !form.descripcion || !form.nombre || !form.numeroDoc || !form.email) {
      toast.error('Por favor complete todos los campos obligatorios.')
      return
    }
    setEnviando(true)
    await new Promise(r => setTimeout(r, 1200))
    const prefijo = form.tipo
    const numero  = String(Math.floor(1000 + Math.random() * 9000))
    const anio    = new Date().getFullYear()
    setRadicado(`${prefijo}-${anio}-${numero}`)
    setEnviando(false)
  }

  if (radicado) {
    return (
      <div className="max-w-lg mx-auto text-center space-y-6 py-10">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
          <Send size={28} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-[--inst-azul]">¡Solicitud radicada!</h2>
        <div className="bg-[--surface] border border-[--border] rounded-xl p-6 space-y-2">
          <p className="text-sm text-[--text-muted]">Su número de radicado es:</p>
          <p className="text-2xl font-bold tracking-widest text-[--inst-azul]">{radicado}</p>
          <p className="text-xs text-[--text-muted]">
            Guarde este número para consultar el estado de su solicitud.<br />
            Se enviará una confirmación al correo <strong>{form.email}</strong>.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate('/consulta')}
            className="px-5 py-2.5 rounded-lg border border-[--inst-azul] text-[--inst-azul] text-sm font-medium hover:bg-blue-50 transition-colors"
          >
            Consultar estado
          </button>
          <button
            onClick={() => { setForm(INITIAL); setArchivos([]); setRadicado(null) }}
            className="px-5 py-2.5 rounded-lg bg-[--inst-azul] text-white text-sm font-medium hover:bg-[--inst-azul-claro] transition-colors"
          >
            Nueva solicitud
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Encabezado */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg hover:bg-[--border] transition-colors text-[--text-muted]"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-[--inst-azul]">Radicar solicitud</h1>
          <p className="text-xs text-[--text-muted]">Todos los campos marcados con * son obligatorios</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Clasificación */}
        <section className="bg-[--surface] border border-[--border] rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-sm text-[--inst-azul] uppercase tracking-wide">
            Tipo de solicitud
          </h2>
          <div>
            <label className="block text-sm font-medium text-[--text] mb-1">
              Tipo <span className="text-[--inst-rojo]">*</span>
            </label>
            <select
              value={form.tipo}
              onChange={set('tipo')}
              required
              className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
            >
              <option value="">Seleccione el tipo de solicitud</option>
              {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[--text] mb-1">
              Canal de radicación
            </label>
            <select
              value={form.canal}
              onChange={set('canal')}
              className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
            >
              {CANALES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
        </section>

        {/* Datos del solicitante */}
        <section className="bg-[--surface] border border-[--border] rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-sm text-[--inst-azul] uppercase tracking-wide">
            Datos del solicitante
          </h2>
          <div>
            <label className="block text-sm font-medium text-[--text] mb-1">
              Nombre completo <span className="text-[--inst-rojo]">*</span>
            </label>
            <input
              type="text"
              value={form.nombre}
              onChange={set('nombre')}
              required
              placeholder="Nombre y apellidos"
              className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[--text] mb-1">Tipo de documento</label>
              <select
                value={form.tipoDoc}
                onChange={set('tipoDoc')}
                className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
              >
                <option value="CC">Cédula de ciudadanía</option>
                <option value="CE">Cédula de extranjería</option>
                <option value="PA">Pasaporte</option>
                <option value="NIT">NIT</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[--text] mb-1">
                Número de documento <span className="text-[--inst-rojo]">*</span>
              </label>
              <input
                type="text"
                value={form.numeroDoc}
                onChange={set('numeroDoc')}
                required
                placeholder="Sin puntos ni guiones"
                className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-[--text] mb-1">
                Correo electrónico <span className="text-[--inst-rojo]">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={set('email')}
                required
                placeholder="correo@ejemplo.com"
                className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[--text] mb-1">Teléfono</label>
              <input
                type="tel"
                value={form.telefono}
                onChange={set('telefono')}
                placeholder="Opcional"
                className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
              />
            </div>
          </div>
        </section>

        {/* Contenido */}
        <section className="bg-[--surface] border border-[--border] rounded-xl p-6 space-y-4">
          <h2 className="font-semibold text-sm text-[--inst-azul] uppercase tracking-wide">
            Contenido de la solicitud
          </h2>
          <div>
            <label className="block text-sm font-medium text-[--text] mb-1">
              Asunto <span className="text-[--inst-rojo]">*</span>
            </label>
            <input
              type="text"
              value={form.asunto}
              onChange={set('asunto')}
              required
              maxLength={200}
              placeholder="Resumen breve de su solicitud"
              className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[--text] mb-1">
              Descripción <span className="text-[--inst-rojo]">*</span>
            </label>
            <textarea
              value={form.descripcion}
              onChange={set('descripcion')}
              required
              rows={5}
              placeholder="Describa detalladamente su solicitud, los hechos y lo que solicita a la Corte..."
              className="w-full border border-[--border] rounded-lg px-3 py-2 text-sm bg-[--surface] text-[--text] focus:outline-none focus:ring-2 focus:ring-[--inst-azul] resize-none"
            />
          </div>

          {/* Adjuntos */}
          <div>
            <label className="block text-sm font-medium text-[--text] mb-2">
              Documentos adjuntos <span className="text-[--text-muted] font-normal">(opcional, máx. 5 archivos de 10 MB)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer w-fit border border-dashed border-[--border] rounded-lg px-4 py-2.5 text-sm text-[--text-muted] hover:border-[--inst-azul] hover:text-[--inst-azul] transition-colors">
              <Upload size={16} />
              Adjuntar archivo
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                onChange={handleArchivos}
                className="hidden"
              />
            </label>
            {archivos.length > 0 && (
              <ul className="mt-2 space-y-1">
                {archivos.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-[--text-muted]">
                    <span className="truncate max-w-xs">{f.name}</span>
                    <span className="text-[--border]">({(f.size / 1024).toFixed(0)} KB)</span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="text-[--inst-rojo] hover:opacity-70"
                    >
                      <X size={13} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Aviso de privacidad */}
        <p className="text-xs text-[--text-muted] bg-blue-50 border border-blue-100 rounded-lg px-4 py-3">
          Al enviar esta solicitud, usted autoriza a la Corte Suprema de Justicia el tratamiento de sus datos personales
          conforme a la Ley 1581 de 2012 y la Política de Tratamiento de Datos Personales de la institución.
        </p>

        <button
          type="submit"
          disabled={enviando}
          className="w-full flex items-center justify-center gap-2 bg-[--inst-azul] hover:bg-[--inst-azul-claro] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          {enviando ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              <Send size={16} />
              Radicar solicitud
            </>
          )}
        </button>
      </form>
    </div>
  )
}
