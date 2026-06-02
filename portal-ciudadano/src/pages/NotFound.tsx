import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
      <p className="text-6xl font-bold text-[--inst-azul] opacity-20">404</p>
      <h1 className="text-xl font-semibold text-[--text]">Página no encontrada</h1>
      <p className="text-sm text-[--text-muted] max-w-sm">
        La dirección que buscaba no existe en este portal. Verifique la URL o regrese al inicio.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-[--inst-azul] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[--inst-azul-claro] transition-colors no-underline"
      >
        <Home size={16} />
        Ir al inicio
      </Link>
    </div>
  )
}
