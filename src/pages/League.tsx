import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

interface LeagueConfig {
  key: string
  label: string
  newsUrl: string
  scoreboardUrl: string
}

const LEAGUES: LeagueConfig[] = [
  { key: 'nhl', label: 'NHL', newsUrl: 'http://site.api.espn.com/apis/site/v2/sports/hockey/nhl/news', scoreboardUrl: 'http://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard' },
  { key: 'mlb', label: 'MLB', newsUrl: 'http://site.api.espn.com/apis/site/v2/sports/baseball/mlb/news', scoreboardUrl: 'http://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard' },
  { key: 'nfl', label: 'NFL', newsUrl: 'http://site.api.espn.com/apis/site/v2/sports/football/nfl/news', scoreboardUrl: 'http://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard' },
  { key: 'nba', label: 'NBA', newsUrl: 'http://site.api.espn.com/apis/site/v2/sports/basketball/nba/news', scoreboardUrl: 'http://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard' },
]

const League: React.FC = () => {
  const { league } = useParams<{ league: string }>()
  const [loading, setLoading] = useState(true)
  const [news, setNews] = useState<unknown[]>([])
  const [scores, setScores] = useState<unknown[]>([])

  const activeLeagues = LEAGUES.filter((l) => l.key === league)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        if (activeLeagues.length === 0) {
          setLoading(false)
          return
        }

        const newsPromises = activeLeagues.map((l) =>
          fetch(l.newsUrl).then((r) => r.json())
        )
        const scorePromises = activeLeagues.map((l) =>
          fetch(l.scoreboardUrl).then((r) => r.json())
        )

        const data = await Promise.all([...newsPromises, ...scorePromises])
        console.log('News', data[0])
        console.log('Scores', data[1])
        setNews(data[0])
        setScores(data[1])
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [league])

  return (
    <div className="main">
      {loading ? <p>Loading...</p> : <pre>{JSON.stringify(news.header, null, 2)}</pre>}
      {loading ? <p>Loading...</p> : <pre>{JSON.stringify(scores.leagues[0].name, null, 2)}</pre>}
    </div>
  )
}

export default League
