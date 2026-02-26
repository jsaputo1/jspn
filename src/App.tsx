import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Layout/Header.tsx'
import League from './pages/League.tsx'
import Footer from './components/Layout/Footer.tsx'

const App: React.FC = () => {
  return (
    <div className="container">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<League />} />
          <Route path="/:league" element={<League />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App 