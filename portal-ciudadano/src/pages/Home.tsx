import { Link } from 'react-router-dom'
import { FileText, Search, Clock, Shield } from 'lucide-react'

const OPCIONES = [
  {
    to: '/nueva-solicitud',
    icon: FileText,
    titulo: 'Radicar una solicitud',
    desc: 'Presente su petición, queja, reclamo, tutela o solicitud de información ante la Corte Suprema de Justicia.',
    accion: 'Radicar ahora',
    accionBg: 'var(--inst-azul)',
  },
  {
    to: '/consulta',
    icon: Search,
    titulo: 'Consultar estado',
    desc: 'Conozca el estado de su solicitud ingresando el número de radicado que recibió al momento de radicar.',
    accion: 'Consultar estado',
    accionBg: 'var(--inst-rojo)',
  },
]

const INFO = [
  {
    icon: Clock,
    titulo: 'Tiempos de respuesta',
    items: [
      'Derecho de petición: 15 días hábiles',
      'Tutela: 10 días hábiles',
      'Consultas: 30 días hábiles',
      'Entidades de control: 5 días hábiles',
    ],
  },
  {
    icon: Shield,
    titulo: 'Sus datos están protegidos',
    items: [
      'Información tratada bajo la Ley 1581 de 2012',
      'Acceso restringido solo a funcionarios autorizados',
      'Confirmación de radicado por correo electrónico',
      'Trazabilidad completa de su solicitud',
    ],
  },
]

export default function Home() {
  return (
    <div className="space-y-8">

      {/* Hero */}
      <section className="text-center space-y-2 py-2">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--inst-azul)' }}>
          Bienvenido al Portal de Atención al Ciudadano
        </h2>
        <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: 'var(--subtle)' }}>
          Radique o consulte peticiones, quejas, reclamos, tutelas y solicitudes
          de información dirigidas a la Corte Suprema de Justicia de Colombia.
        </p>
      </section>

      {/* Tarjetas de acción */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {OPCIONES.map(({ to, icon: Icon, titulo, desc, accion, accionBg }) => (
          <div
            key={to}
            className="bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border2)] hover:shadow-md rounded-xl p-5 flex flex-col gap-4 transition-all duration-200 cursor-default"
            style={{ ['--tw-translate-y' as string]: '0px' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
          >
            {/* Ícono */}
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: 'var(--surface2)' }}
            >
              <Icon size={20} style={{ color: 'var(--inst-azul)' }} />
            </div>

            {/* Texto */}
            <div className="flex-1 space-y-1">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{titulo}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--subtle)' }}>{desc}</p>
            </div>

            {/* Botón */}
            <Link
              to={to}
              className="inline-block text-center text-white text-xs font-medium px-4 py-2 rounded-lg no-underline transition-opacity duration-150 hover:opacity-85"
              style={{ backgroundColor: accionBg }}
            >
              {accion}
            </Link>
          </div>
        ))}
      </section>

      {/* Tarjetas de información */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {INFO.map(({ icon: Icon, titulo, items }) => (
          <div
            key={titulo}
            className="bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border2)] hover:shadow-sm rounded-xl p-5 space-y-3 transition-all duration-200 cursor-default"
          >
            <div className="flex items-center gap-2">
              <Icon size={15} style={{ color: 'var(--inst-azul)' }} />
              <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text2)' }}>
                {titulo}
              </h3>
            </div>
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li key={item} className="text-xs flex gap-2" style={{ color: 'var(--subtle)' }}>
                  <span className="font-bold shrink-0" style={{ color: 'var(--inst-amarillo)' }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Aviso legal */}
      <p
        className="text-xs text-center pt-5"
        style={{ color: 'var(--muted)', borderTop: '1px solid var(--border)' }}
      >
        Canal oficial de la Corte Suprema de Justicia de Colombia.
        Para comunicaciones urgentes llame a la línea gratuita{' '}
        <strong style={{ color: 'var(--text2)' }}>018000 910615</strong>.
      </p>
    </div>
  )
}
