import './index.css'

const LatestMatches = props => {
  const {details} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    id,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    matchStatus,
  } = details
  const altValue = `latest match ${competingTeam}`
  return (
    <div className="latest-match-container">
      <div className="latest-match-card">
        <div>
          <p className="latest-match-paragraph match-paragraph">
            {competingTeam}
          </p>
          <p className="latest-match-paragraph">{date}</p>
          <p className="latest-match-paragraph">{venue}</p>
          <p className="latest-match-paragraph">{result}</p>
        </div>
        <img src={competingTeamLogo} alt={altValue} className="latest-image" />
      </div>
      <hr className="hr-line" />
      <div className="card">
        <p className="latest-match-paragraph" style={{textAlign: 'flex-end'}}>
          First Innings
        </p>
        <p className="latest-match-paragraph">{firstInnings}</p>
        <p className="latest-match-paragraph">Second Innings</p>
        <p className="latest-match-paragraph">{secondInnings}</p>
        <p className="latest-match-paragraph">Man Of The Match</p>
        <p className="latest-match-paragraph">{manOfTheMatch}</p>
        <p className="latest-match-paragraph">Umpires</p>
        <p className="latest-match-paragraph">{umpires}</p>
      </div>
    </div>
  )
}
export default LatestMatches
