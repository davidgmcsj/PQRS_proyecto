import { Link, useLocation } from 'react-router-dom'
import { Scale } from 'lucide-react'

const NAV = [
  { to: '/',                label: 'Inicio' },
  { to: '/nueva-solicitud', label: 'Radicar solicitud' },
  { to: '/consulta',        label: 'Consultar estado' },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="w-full bg-[--inst-azul] shadow-md">
      {/* Franja institucional superior */}
      <div className="h-1.5 bg-[--inst-amarillo]" />

      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo + nombre */}
        <Link to="/" className="flex items-center gap-3 text-white no-underline">
          <img
            src="/CorteTec.png"
            alt="Corte Suprema de Justicia"
            className="h-10 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
          <div className="leading-tight hidden sm:block">
            <p className="text-xs font-normal text-white/70 uppercase tracking-widest">
              Corte Suprema de Justicia
            </p>
            <p className="text-sm font-semibold text-white">
              Portal Ciudadano
            </p>
          </div>
          <Scale className="text-[--inst-amarillo] sm:hidden" size={24} />
        </Link>

        {/* Navegación */}
        <nav className="flex items-center gap-1">
          {NAV.map(({ to, label }) => {
            const active = pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={[
                  'px-3 py-1.5 rounded text-sm transition-colors no-underline',
                  active
                    ? 'bg-white text-[--inst-azul] font-semibold'
                    : 'text-white/90 hover:bg-white/10',
                ].join(' ')}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
