import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const LEAGUES = [
  { path: '/', label: 'All' },
  { path: '/nhl', label: 'NHL' },
  { path: '/mlb', label: 'MLB' },
  { path: '/nfl', label: 'NFL' },
  { path: '/nba', label: 'NBA' },
]

const Header: React.FC = () => {
  const { pathname } = useLocation()

  return (
    <header className="header fixed-top mb-3 mt-0">
      <div className='container'>
        <div className="d-flex justify-content-between py-3 me-md-6 me-4">
          <Link to="/">
            <img src="../public/images/logo.png" alt="JSPN Logo" />
          </Link>
          <nav className='d-flex justify-content-center gap-4'>
            {LEAGUES.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={pathname === path ? 'fw-bold' : ''}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header 