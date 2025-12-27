import {Link} from 'react-router-dom'

import './index.css'

const TeamCard = props => {
  const {details} = props
  const {id, teamImageUrl, name} = details
  return (
    <Link to={`/team-matches/${id}`}>
      <li className="card-list-element">
        <img src={teamImageUrl} alt={name} className="card-img" />
        <p className="card-paragraph">{name}</p>
      </li>
    </Link>
  )
}
export default TeamCard
