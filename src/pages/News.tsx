import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { timeAgo } from '../helpers/time'

interface NewsArticle {
  id?: string
  headline?: string
  description?: string
  type?: string
  published?: string
  images?: Array<{
    url: string
    caption?: string
  }>
  links?: {
    web?: { href: string }
    mobile?: { href: string }
  }
}

const News: React.FC = () => {
  const { sport } = useParams<{ sport: string }>()
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)

  const apiUrls: Record<string, string> = {
    mlb: 'http://site.api.espn.com/apis/site/v2/sports/baseball/mlb/news',
    nfl: 'http://site.api.espn.com/apis/site/v2/sports/football/nfl/news',
    nhl: 'http://site.api.espn.com/apis/site/v2/sports/hockey/nhl/news',
    nba: 'http://site.api.espn.com/apis/site/v2/sports/basketball/nba/news',
  }
  const apiUrl = apiUrls[sport ?? 'mlb']

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      try {
        const response = await fetch(apiUrl)
        const data = await response.json()
        console.log(data)
        setArticles(data.articles || [])
      } catch (error) {
        console.error('Error fetching news:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [sport])

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>{sport?.toUpperCase()} News</h1>
      {articles.map((article) => {
        return (
          <div key={article.id || Math.random()} className='d-flex flex-column gap-2 my-4'>
            {article.images && article.images[0] && (
              <img src={article.images[0].url} alt={article.images[0].caption || 'News image'} />
            )}
            {article.type && (
              <span>{article.type}</span>
            )}
            {article.headline && (
              <h3>{article.headline}</h3>
            )}
            {article.description && (
              <p>{article.description}</p>
            )}
            {article.published && (
              <p>
                {timeAgo(article.published)}
              </p>
            )}
            {(article.links?.web?.href || article.links?.mobile?.href) && (
              <div>
                {article.links?.web?.href && (
                  <a href={article.links.web.href} target="_blank" rel="noopener noreferrer">
                    Web Link
                  </a>
                )}
                {article.links?.mobile?.href && (
                  <a href={article.links.mobile.href} target="_blank" rel="noopener noreferrer">
                    Mobile Link
                  </a>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default News