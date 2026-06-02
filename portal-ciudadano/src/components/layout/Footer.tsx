export default function Footer() {
  return (
    <footer className="bg-[--inst-azul] text-white/70 text-xs">
      <div className="h-1 bg-[--inst-amarillo]" />
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          © {new Date().getFullYear()} Corte Suprema de Justicia de Colombia. Todos los derechos reservados.
        </p>
        <p>
          Cra. 7 No. 16-98, Bogotá D.C. &nbsp;|&nbsp; Línea gratuita: 018000 910615
        </p>
      </div>
    </footer>
  )
}
