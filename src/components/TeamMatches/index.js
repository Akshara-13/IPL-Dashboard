import {Component} from 'react'

import Loader from 'react-loader-spinner'

import LatestMatches from '../LatestMatch'

import RecentMatches from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {
    bannerUrl: [],
    isLoading: true,
    latestMatchesdetails: {},
    recentMatches: {},
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const bannerImgUrl = {
      teamBannerUrl: data.team_banner_url,
    }
    const latestMatches = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }
    const recentMatchesDetails = data.recent_matches.map(each => ({
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))
    this.setState({
      isLoading: false,
      bannerUrl: bannerImgUrl,
      latestMatchesdetails: latestMatches,
      recentMatches: recentMatchesDetails,
    })
  }

  render() {
    const {
      isLoading,
      bannerUrl,
      latestMatchesdetails,
      recentMatches,
    } = this.state
    return (
      <div className="match-container">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />{' '}
          </div>
        ) : (
          <div className="match-card">
            <img
              src={bannerUrl.teamBannerUrl}
              alt="team banner"
              className="match-image"
            />
            <h1 className="match-heading">LatestMatch</h1>
            <LatestMatches
              details={latestMatchesdetails}
              key={latestMatchesdetails.id}
            />
            <ul className="recent-match-list-container">
              {recentMatches.map(each => (
                <RecentMatches details={each} key={each.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}
export default TeamMatches
