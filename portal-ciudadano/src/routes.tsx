import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import RootLayout from './components/layout/RootLayout'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const NuevaSolicitud = lazy(() => import('./pages/NuevaSolicitud'))
const ConsultaEstado = lazy(() => import('./pages/ConsultaEstado'))

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-8 h-8 border-4 border-[--inst-azul] border-t-transparent rounded-full animate-spin" />
  </div>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Suspense fallback={<PageLoader />}><Home /></Suspense>,
      },
      {
        path: 'nueva-solicitud',
        element: <Suspense fallback={<PageLoader />}><NuevaSolicitud /></Suspense>,
      },
      {
        path: 'consulta',
        element: <Suspense fallback={<PageLoader />}><ConsultaEstado /></Suspense>,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])
