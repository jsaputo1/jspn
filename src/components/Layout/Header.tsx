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
        <div className="header-row d-flex align-items-center justify-content-start py-0 gap-7">
          <h2 className="logo-header">
            <Link to="/">JSPN</Link>
          </h2>
          <nav className='d-flex justify-content-center gap-4'>
            {LEAGUES.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={pathname === path ? 'fw-bold text-decoration-underline text-white' : ''}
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