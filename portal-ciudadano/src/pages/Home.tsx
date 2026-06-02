import { Link } from 'react-router-dom'
import { FileText, Search, Clock, Shield } from 'lucide-react'

const OPCIONES = [
  {
    to: '/nueva-solicitud',
    icon: FileText,
    titulo: 'Radicar una solicitud',
    desc: 'Presente su petición, queja, reclamo, tutela o solicitud de información ante la Corte Suprema de Justicia.',
    accion: 'Radicar ahora',
    color: 'bg-[--inst-azul] hover:bg-[--inst-azul-claro]',
  },
  {
    to: '/consulta',
    icon: Search,
    titulo: 'Consultar estado',
    desc: 'Conozca el estado de su solicitud ingresando el número de radicado que recibió al momento de radicar.',
    accion: 'Consultar',
    color: 'bg-[--inst-rojo] hover:bg-red-700',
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
    <div className="space-y-10">
      {/* Hero */}
      <section className="text-center space-y-3 py-4">
        <h1 className="text-3xl font-bold text-[--inst-azul]">
          Portal de Atención al Ciudadano
        </h1>
        <p className="text-[--text-muted] max-w-xl mx-auto text-base leading-relaxed">
          Radique o consulte peticiones, quejas, reclamos, tutelas y solicitudes
          de información dirigidas a la Corte Suprema de Justicia de Colombia.
        </p>
      </section>

      {/* Tarjetas de acción */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {OPCIONES.map(({ to, icon: Icon, titulo, desc, accion, color }) => (
          <div
            key={to}
            className="bg-[--surface] border border-[--border] rounded-xl p-6 flex flex-col gap-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[--bg]">
                <Icon size={24} className="text-[--inst-azul]" />
              </div>
              <h2 className="text-lg font-semibold text-[--text]">{titulo}</h2>
            </div>
            <p className="text-sm text-[--text-muted] leading-relaxed flex-1">{desc}</p>
            <Link
              to={to}
              className={[
                'inline-block text-center text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors no-underline',
                color,
              ].join(' ')}
            >
              {accion}
            </Link>
          </div>
        ))}
      </section>

      {/* Información útil */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {INFO.map(({ icon: Icon, titulo, items }) => (
          <div
            key={titulo}
            className="bg-[--surface] border border-[--border] rounded-xl p-6 space-y-3"
          >
            <div className="flex items-center gap-2 text-[--inst-azul]">
              <Icon size={18} />
              <h3 className="font-semibold text-sm">{titulo}</h3>
            </div>
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li key={item} className="text-sm text-[--text-muted] flex gap-2">
                  <span className="text-[--inst-amarillo] font-bold mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Aviso legal */}
      <p className="text-xs text-center text-[--text-muted] border-t border-[--border] pt-6">
        Este portal es el canal oficial de la Corte Suprema de Justicia de Colombia para la recepción y seguimiento de solicitudes ciudadanas.
        Para comunicaciones urgentes llame a la línea gratuita <strong>018000 910615</strong>.
      </p>
    </div>
  )
}
