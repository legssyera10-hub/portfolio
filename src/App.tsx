import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Le site est une page unique. Les anciennes routes rendaient exactement le
// meme contenu que la page d'accueil : elles renvoient desormais vers l'ancre
// correspondante, ce qui supprime le contenu duplique.
const LEGACY = ['about', 'projects', 'experience', 'contact']

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        {LEGACY.map((section) => (
          <Route
            key={section}
            path={`/${section}`}
            element={<Navigate to={`/#${section}`} replace />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
