import React from 'react'
import { timeAgo } from '../helpers/time'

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

interface FeaturedArticleData {
  headline: string
  description: string
  published: string
  images?: ArticleImage[]
  byline?: string
  links?: ArticleLinks
}

interface FeaturedArticleProps {
  article?: FeaturedArticleData | null
  leagueName: string
  leagueLogo: string
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ article, leagueName, leagueLogo }) => {
  if (!article) return null

  const image = article.images?.[0]
  const href = article.links?.web?.href

  return (
    <article className="featured-article bg-light py-4 rounded-4 px-3">
      <div className="d-flex align-items-center gap-2 pb-3 flex-wrap">
        <img src={leagueLogo} alt={leagueName} width={40} height={40} />
        <h2 className="fs-3 mb-0">Featured Article</h2>
      </div>
      {image && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="d-block mb-3">
          <img
            src={image.url}
            alt={image.alt || article.headline}
            className="rounded-top-4 w-100 featured-image"
          />
        </a>
      )}
      <div className="details">
        <div className="mb-2">
          <h3 className="fs-2 mb-1">
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-dark">
                {article.headline}
              </a>
            ) : (
              article.headline
            )}
          </h3>
        </div>
        <p className="mb-2">{article.description}</p>
        <div className="d-flex flex-wrap gap-2">
          {article.byline && <span className="small text-muted">{article.byline} •</span>}
          <span className="small text-muted">{timeAgo(article.published)}</span>
        </div>
      </div>
    </article>
  )
}

export default FeaturedArticle
