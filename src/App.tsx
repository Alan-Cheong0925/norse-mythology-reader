import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'
import { ReaderPage } from '@/pages/ReaderPage'
import { TimelinePage } from '@/pages/TimelinePage'
import { EncyclopediaPage } from '@/pages/EncyclopediaPage'

export interface AppProps {
  readonly className?: string
}

function HomeRedirect() {
  const { lastChapterId } = useApp()
  return <Navigate to={`/read/${lastChapterId}`} replace />
}

export function App({ className }: AppProps) {
  return (
    <AppProvider>
      <div className={className}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/read" element={<HomeRedirect />} />
            <Route path="/read/:chapterId" element={<ReaderPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/encyclopedia" element={<EncyclopediaPage />} />
            <Route path="*" element={<HomeRedirect />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AppProvider>
  )
}

export default App
