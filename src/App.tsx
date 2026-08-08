import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Brief from './pages/Brief'
import Interrogation from './pages/Interrogation'
import Prd from './pages/Prd'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Brief />} />
        <Route path="/interrogation" element={<Interrogation />} />
        <Route path="/prd" element={<Prd />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
