import { Link, useLocation } from 'react-router-dom'

const NAV = [
  { to: '/',                label: 'Inicio' },
  { to: '/nueva-solicitud', label: 'Radicar solicitud' },
  { to: '/consulta',        label: 'Consultar estado' },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="w-full shadow-md">
      {/* Franja amarilla institucional superior */}
      <div className="h-2 w-full" style={{ backgroundColor: 'var(--inst-amarillo)' }} />

      {/* Banda principal blanca — logo izquierda + nav derecha */}
      <div className="w-full bg-white" style={{ borderBottom: '3px solid var(--inst-azul)' }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-6">

          {/* Logo + texto — izquierda */}
          <div className="flex items-center gap-4">
            <img
              src="/CorteTec.png"
              alt="Corte Suprema de Justicia de Colombia"
              className="h-20 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
            <div className="flex flex-col gap-0.5">
              <p
                className="text-xs font-normal uppercase tracking-widest"
                style={{ color: 'var(--inst-azul)', opacity: 0.65 }}
              >
                República de Colombia
              </p>
              <h1
                className="text-2xl font-bold leading-tight"
                style={{
                  color: 'var(--inst-azul)',
                  fontFamily: '"Bookman Old Style", "Book Antiqua", Georgia, serif',
                }}
              >
                Portal Ciudadano
              </h1>
              <p
                className="text-sm"
                style={{ color: 'var(--inst-azul)', opacity: 0.8 }}
              >
                Consulta y Radicación de PQRS
              </p>
            </div>
          </div>

          {/* Navegación — derecha */}
          <nav className="flex items-center gap-1">
            {NAV.map(({ to, label }) => {
              const active = pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all duration-150"
                  style={{
                    backgroundColor: active ? 'var(--inst-azul)' : 'transparent',
                    color: active ? '#ffffff' : 'var(--inst-azul)',
                    border: `1px solid ${active ? 'var(--inst-azul)' : 'var(--border)'}`,
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      const el = e.currentTarget as HTMLElement
                      el.style.backgroundColor = 'var(--inst-azul)'
                      el.style.color = '#ffffff'
                      el.style.borderColor = 'var(--inst-azul)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      const el = e.currentTarget as HTMLElement
                      el.style.backgroundColor = 'transparent'
                      el.style.color = 'var(--inst-azul)'
                      el.style.borderColor = 'var(--border)'
                    }
                  }}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
