import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Scoreboard from '../components/Scoreboard'
import FeaturedArticle from '../components/FeaturedArticle'

interface LeagueConfig {
  key: string
  label: string
  newsUrl: string
  scoreboardUrl: string
}

interface ArticleImage {
  url: string
  alt?: string
}

interface ArticleLink {
  href: string
}

interface ArticleLinks {
  web?: ArticleLink
}

interface Article {
  headline: string
  description: string
  published: string
  images?: ArticleImage[]
  byline?: string
  links?: ArticleLinks
}

interface NewsResponse {
  articles?: Article[]
}

interface ScoreboardData {
  leagues: Array<{
    abbreviation: string
    logos: Array<{ href: string }>
  }>
  day?: { date: string }
  events: Array<{
    id: string
    competitions?: Array<{
      competitors: Array<{
        winner: boolean
        score: string
        team: { name: string; logo: string }
      }>
      status?: {
        displayClock?: string
        period?: number
        type?: { completed?: boolean; shortDetail?: string }
      }
    }>
    status?: {
      displayClock?: string
      period?: number
      type?: { completed?: boolean; shortDetail?: string }
    }
  }>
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
  const [news, setNews] = useState<NewsResponse | null>(null)
  const [scoreboard, setScoreboard] = useState<ScoreboardData | null>(null)

  const activeLeague = LEAGUES.find((l) => l.key === league)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        if (!activeLeague) {
          setLoading(false)
          return
        }

        const [newsRes, scoreRes] = await Promise.all([
          fetch(activeLeague.newsUrl).then((r) => r.json()),
          fetch(activeLeague.scoreboardUrl).then((r) => r.json()),
        ])

        setNews(newsRes)
        setScoreboard(scoreRes)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [league])

  const leagueName = scoreboard?.leagues?.[0]?.abbreviation ?? ''
  const leagueLogo = scoreboard?.leagues?.[0]?.logos?.[0]?.href ?? ''
  const events = scoreboard?.events ?? []
  const featuredArticle = news?.articles?.[0]

  return (
    <div className="main">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {featuredArticle && (
            <div className="mb-4">
              <FeaturedArticle article={featuredArticle}
                leagueName={leagueName}
                leagueLogo={leagueLogo} />
            </div>
          )}
          <Scoreboard
            leagueName={leagueName}
            leagueLogo={leagueLogo}
            events={events}
            date={scoreboard?.day?.date}
          />
        </>
      )}
    </div>
  )
}

export default League
