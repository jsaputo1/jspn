import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import News from './pages/News.tsx'
import Scores from './pages/Scores.tsx'
import Header from './components/Layout/Header.tsx'
import Footer from './components/Layout/Footer.tsx'

const App: React.FC = () => {
  return (
    <div className="container">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/news/:sport" element={<News />} />
          <Route path="/news" element={<News />} />
          <Route path="/scores" element={<Scores />} />
          <Route path="/" element={<News />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App 