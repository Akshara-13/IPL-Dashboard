import './index.css'

const RecentMatches = props => {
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
  const altValue = `competing team ${competingTeam}`
  let colour
  if (matchStatus === 'Won') {
    colour = 'green'
  } else {
    colour = 'red'
  }
  return (
    <li className="recent-match-list">
      <img src={competingTeamLogo} alt={altValue} className="recent-img" />
      <p className="recent-paragraph">{competingTeam}</p>
      <p className="recent-paragraph">{result}</p>
      <p className="recent-paragraph">{venue}</p>
      <p className="recent-paragraph" style={{color: `${colour}`}}>
        {matchStatus}
      </p>
    </li>
  )
}
export default RecentMatches
