import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from '@/context/AppContext'
import { IntroPage } from '@/pages/IntroPage'
import { ReaderPage } from '@/pages/ReaderPage'
import { TimelinePage } from '@/pages/TimelinePage'
import { EncyclopediaPage } from '@/pages/EncyclopediaPage'

export interface AppProps {
  readonly className?: string
}

function ReadRedirect() {
  const { lastChapterId } = useApp()
  return <Navigate to={`/read/${lastChapterId}`} replace />
}

export function App({ className }: AppProps) {
  return (
    <AppProvider>
      <div className={className}>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/" element={<IntroPage />} />
            <Route path="/intro" element={<IntroPage />} />
            <Route path="/read" element={<ReadRedirect />} />
            <Route path="/read/:chapterId" element={<ReaderPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/encyclopedia" element={<EncyclopediaPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AppProvider>
  )
}

export default App
