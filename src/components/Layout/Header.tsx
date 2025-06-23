import React from 'react'
import { Link } from 'react-router-dom'
import './Header.scss'

const Header: React.FC = () => {
  return (
    <header>
      <nav>
        <Link to="/news">News</Link>
        <Link to="/scores">Scores</Link>
      </nav>
    </header>
  )
}

export default Header 