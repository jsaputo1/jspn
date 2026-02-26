import React from 'react'

interface Competitor {
  winner: boolean
  score: string
  team: {
    name: string
    logo: string
  }
}

interface Event {
  id: string
  competitions?: Array<{
    competitors: Competitor[]
    status?: {
      displayClock?: string
      period?: number
      type?: { completed?: boolean; state?: string; shortDetail?: string }
    }
  }>
  status?: {
    displayClock?: string
    period?: number
    type?: { completed?: boolean; state?: string; shortDetail?: string }
  }
}

interface ScoreboardProps {
  leagueName: string
  leagueLogo: string
  events: Event[]
  date?: string
}

const formatScoreboardDate = (dateStr?: string) => {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr + 'T12:00:00')
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}

const getPeriodLabel = (period?: number) => {
  if (!period) return ''
  const ordinals = ['', '1st', '2nd', '3rd', 'OT', '2OT', '3OT']
  return ordinals[period] || `${period}`
}

const Scoreboard: React.FC<ScoreboardProps> = ({ leagueName, leagueLogo, events, date }) => {
  return (
    <div className="scoreboard bg-light px-3 py-4 rounded-4">
      <div className="d-flex align-items-center justify-content-between gap-2 mb-3 border-bottom border-grey pb-2 flex-wrap">
        <div className="d-flex align-items-center gap-2">
          <img src={leagueLogo} alt={leagueName} width={40} height={40} />
          <h2 className="fs-3 mb-0">{leagueName} SCOREBOARD</h2>
        </div>
        <h2 className="fs-3 mb-0">{formatScoreboardDate(date)}</h2>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {events.map((event) => {
          const comp = event.competitions?.[0]
          const competitors = comp?.competitors ?? []
          const status = comp?.status ?? event.status
          const isFinal = status?.type?.completed
          const isScheduled = status?.type?.state === 'pre' || (!isFinal && !status?.displayClock && !status?.period)
          const timeDisplay = isFinal
            ? 'Final'
            : isScheduled
              ? (status?.type?.shortDetail)
              : `${status?.displayClock ?? ''} - ${getPeriodLabel(status?.period)}`.trim()
          return (
            <div key={event.id} className="col card  border-bottom border-grey border-end">
              {competitors.map((c) => (
                <div key={c.team.name} className="d-flex align-items-center justify-content-between mb-1 pe-2">
                  <div className="d-flex align-items-center gap-2">
                    <img src={c.team.logo} alt="" width={20} height={20} />
                    <span className={c.winner ? 'fw-bold' : ''}>{c.team.name}</span>
                  </div>
                  <span className={c.winner ? 'fw-bold' : ''}>{c.score}</span>
                </div>
              ))}
              <div className={`mt-2 small fw-bold pb-2 ${isFinal || isScheduled ? 'text-muted' : 'text-red'}`}>{timeDisplay}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Scoreboard
