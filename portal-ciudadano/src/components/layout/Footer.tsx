export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
      <div
        className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2"
      >
        <p className="text-xs" style={{ color: 'var(--muted)' }}>
          © {new Date().getFullYear()} Corte Suprema de Justicia de Colombia. Todos los derechos reservados.
        </p>
        <p className="text-xs" style={{ color: 'var(--muted)' }}>
          Cra. 7 No. 16-98, Bogotá D.C.&nbsp;&nbsp;|&nbsp;&nbsp;Línea gratuita: 018000 910615
        </p>
      </div>
    </footer>
  )
}
