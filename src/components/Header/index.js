import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link, withRouter} from 'react-router-dom'

class Header extends Component {
  logoutButton = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  render() {
    return (
      <div className="headerContainer">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="websiteLogo"
          />
        </Link>
        <ul className="itemsList">
          <li className="listItem">
            <Link to="/" className="linkItems">
              Home
            </Link>
          </li>

          <li className="listItem">
            <Link to="/jobs" className="linkItems">
              Jobs
            </Link>
          </li>

          <li className="logoutItem">
            <button
              type="button"
              className="logoutButton"
              onClick={this.logoutButton}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    )
  }
}
export default withRouter(Header)
