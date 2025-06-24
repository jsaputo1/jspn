import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.scss'

const Footer: React.FC = () => {
  return (
    <footer>
      <nav>
        <Link to="/news/mlb">MLB</Link>
        <Link to="/news/nfl">NFL</Link>
        <Link to="/news/nhl">NHL</Link>
        <Link to="/news/nba">NBA</Link>
      </nav>
    </footer>
  )
}

export default Footer 