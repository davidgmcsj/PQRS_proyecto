import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { ChevronLeft, Send, Upload, X, CheckCircle } from 'lucide-react'

const TIPOS = [
  { value: 'PET', label: 'Derecho de petición (15 días hábiles)' },
  { value: 'TUT', label: 'Tutela (10 días hábiles)' },
  { value: 'QJA', label: 'Queja (15 días hábiles)' },
  { value: 'REC', label: 'Reclamo (15 días hábiles)' },
  { value: 'SUG', label: 'Sugerencia (30 días hábiles)' },
  { value: 'INF', label: 'Solicitud de información (15 días hábiles)' },
]

const inputClass =
  'w-full px-3 py-2 rounded-lg text-sm outline-none border transition-colors ' +
  'bg-[var(--bg)] border-[var(--border)] text-[var(--text)] ' +
  'placeholder:text-[var(--muted)] focus:border-[var(--inst-azul)]'

const labelClass = 'block text-xs font-medium mb-1'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 space-y-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text2)' }}>
        {title}
      </h3>
      {children}
    </div>
  )
}

interface FormData {
  tipo: string
  asunto: string
  descripcion: string
  nombre: string
  tipoDoc: string
  numeroDoc: string
  email: string
  telefono: string
}

const INITIAL: FormData = {
  tipo: '', asunto: '', descripcion: '',
  nombre: '', tipoDoc: 'CC', numeroDoc: '', email: '', telefono: '',
}

export default function NuevaSolicitud() {
  const navigate = useNavigate()
  const [form, setForm] = useState<FormData>(INITIAL)
  const [archivos, setArchivos] = useState<File[]>([])
  const [enviando, setEnviando] = useState(false)
  const [radicado, setRadicado] = useState<string | null>(null)

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleArchivos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const validos = files.filter(f => f.size <= 10 * 1024 * 1024)
    if (validos.length < files.length) toast.error('Algunos archivos superan 10 MB y fueron omitidos.')
    setArchivos(prev => [...prev, ...validos].slice(0, 5))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.tipo || !form.asunto || !form.descripcion || !form.nombre || !form.numeroDoc || !form.email) {
      toast.error('Complete todos los campos obligatorios.')
      return
    }
    setEnviando(true)
    await new Promise(r => setTimeout(r, 1200))
    const anio = new Date().getFullYear()
    const num  = String(Math.floor(1000 + Math.random() * 9000))
    setRadicado(`${form.tipo}-${anio}-${num}`)
    setEnviando(false)
  }

  /* ── Pantalla de confirmación ── */
  if (radicado) {
    return (
      <div className="max-w-lg mx-auto space-y-5 py-8">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-8 text-center space-y-5">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto"
            style={{ backgroundColor: 'var(--success-dim)' }}
          >
            <CheckCircle size={28} style={{ color: 'var(--success)' }} />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold" style={{ color: 'var(--text)' }}>¡Solicitud radicada!</h2>
            <p className="text-xs" style={{ color: 'var(--subtle)' }}>
              Su número de radicado es:
            </p>
          </div>
          <div
            className="rounded-lg px-6 py-4"
            style={{ backgroundColor: 'var(--surface2)', border: '1px solid var(--border)' }}
          >
            <p className="text-2xl font-bold tracking-widest" style={{ color: 'var(--inst-azul)' }}>
              {radicado}
            </p>
          </div>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            Guarde este número para consultar el estado.<br />
            Se enviará confirmación a <strong style={{ color: 'var(--text2)' }}>{form.email}</strong>.
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <button
              onClick={() => navigate('/consulta')}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ border: '1px solid var(--inst-azul)', color: 'var(--inst-azul)', backgroundColor: 'transparent' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--surface2)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent' }}
            >
              Consultar estado
            </button>
            <button
              onClick={() => { setForm(INITIAL); setArchivos([]); setRadicado(null) }}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-85"
              style={{ backgroundColor: 'var(--inst-azul)' }}
            >
              Nueva solicitud
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ── Formulario ── */
  return (
    <div className="max-w-2xl mx-auto space-y-5">

      {/* Encabezado */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color: 'var(--muted)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--surface2)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent' }}
        >
          <ChevronLeft size={18} />
        </button>
        <div>
          <h1 className="text-base font-semibold" style={{ color: 'var(--text)' }}>Radicar solicitud</h1>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>Campos marcados con * son obligatorios</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Tipo de solicitud */}
        <Section title="Tipo de solicitud">
          <div>
            <label className={labelClass} style={{ color: 'var(--text2)' }}>
              Tipo <span style={{ color: 'var(--inst-rojo)' }}>*</span>
            </label>
            <select value={form.tipo} onChange={set('tipo')} required className={inputClass}>
              <option value="">Seleccione el tipo de solicitud</option>
              {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
        </Section>

        {/* Datos del solicitante */}
        <Section title="Datos del solicitante">
          <div>
            <label className={labelClass} style={{ color: 'var(--text2)' }}>
              Nombre completo <span style={{ color: 'var(--inst-rojo)' }}>*</span>
            </label>
            <input
              type="text" value={form.nombre} onChange={set('nombre')}
              required placeholder="Nombre y apellidos" className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} style={{ color: 'var(--text2)' }}>Tipo de documento</label>
              <select value={form.tipoDoc} onChange={set('tipoDoc')} className={inputClass}>
                <option value="CC">Cédula de ciudadanía</option>
                <option value="CE">Cédula de extranjería</option>
                <option value="PA">Pasaporte</option>
                <option value="NIT">NIT</option>
              </select>
            </div>
            <div>
              <label className={labelClass} style={{ color: 'var(--text2)' }}>
                Número de documento <span style={{ color: 'var(--inst-rojo)' }}>*</span>
              </label>
              <input
                type="text" value={form.numeroDoc} onChange={set('numeroDoc')}
                required placeholder="Sin puntos ni guiones" className={inputClass}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} style={{ color: 'var(--text2)' }}>
                Correo electrónico <span style={{ color: 'var(--inst-rojo)' }}>*</span>
              </label>
              <input
                type="email" value={form.email} onChange={set('email')}
                required placeholder="correo@ejemplo.com" className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} style={{ color: 'var(--text2)' }}>Teléfono</label>
              <input
                type="tel" value={form.telefono} onChange={set('telefono')}
                placeholder="Opcional" className={inputClass}
              />
            </div>
          </div>
        </Section>

        {/* Contenido */}
        <Section title="Contenido de la solicitud">
          <div>
            <label className={labelClass} style={{ color: 'var(--text2)' }}>
              Asunto <span style={{ color: 'var(--inst-rojo)' }}>*</span>
            </label>
            <input
              type="text" value={form.asunto} onChange={set('asunto')}
              required maxLength={200} placeholder="Resumen breve de su solicitud" className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} style={{ color: 'var(--text2)' }}>
              Descripción <span style={{ color: 'var(--inst-rojo)' }}>*</span>
            </label>
            <textarea
              value={form.descripcion} onChange={set('descripcion')}
              required rows={5} className={inputClass + ' resize-none'}
              placeholder="Describa detalladamente su solicitud, los hechos y lo que solicita a la Corte..."
            />
          </div>

          {/* Adjuntos */}
          <div>
            <label className={labelClass} style={{ color: 'var(--text2)' }}>
              Documentos adjuntos{' '}
              <span style={{ color: 'var(--muted)', fontWeight: 'normal' }}>(opcional, máx. 5 archivos de 10 MB)</span>
            </label>
            <label
              className="flex items-center gap-2 w-fit px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors"
              style={{ border: '1px dashed var(--border2)', color: 'var(--subtle)' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--inst-azul)'
                el.style.color = 'var(--inst-azul)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border2)'
                el.style.color = 'var(--subtle)'
              }}
            >
              <Upload size={14} />
              Adjuntar archivo
              <input type="file" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={handleArchivos} className="hidden" />
            </label>
            {archivos.length > 0 && (
              <ul className="mt-2 space-y-1">
                {archivos.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs" style={{ color: 'var(--subtle)' }}>
                    <span className="truncate max-w-xs">{f.name}</span>
                    <span style={{ color: 'var(--muted)' }}>({(f.size / 1024).toFixed(0)} KB)</span>
                    <button type="button" onClick={() => setArchivos(prev => prev.filter((_, j) => j !== i))}>
                      <X size={12} style={{ color: 'var(--inst-rojo)' }} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>

        {/* Aviso de privacidad */}
        <div
          className="rounded-lg px-4 py-3 text-xs"
          style={{ backgroundColor: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--subtle)' }}
        >
          Al enviar esta solicitud, usted autoriza a la Corte Suprema de Justicia el tratamiento de sus datos
          personales conforme a la Ley 1581 de 2012 y la Política de Tratamiento de Datos Personales de la institución.
        </div>

        <button
          type="submit"
          disabled={enviando}
          className="w-full flex items-center justify-center gap-2 text-white font-semibold py-2.5 rounded-xl transition-opacity disabled:opacity-60 hover:opacity-90"
          style={{ backgroundColor: 'var(--inst-azul)' }}
        >
          {enviando ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              <Send size={15} />
              Radicar solicitud
            </>
          )}
        </button>
      </form>
    </div>
  )
}
