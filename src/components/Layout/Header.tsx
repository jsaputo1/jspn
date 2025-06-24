import React from 'react'
import { Link } from 'react-router-dom'

const Header: React.FC = () => {
  return (
    <header className="header fixed-top mb-3 mt-0">
      <div className='container'>
        <div className="d-flex justify-content-between py-3 me-md-6 me-4">
          <img src="../public/images/logo.png" alt="Logo" />
          <nav className='d-flex justify-content-center gap-4'>
            <Link to="/news">News</Link>
            <Link to="/scores">Scores</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header 