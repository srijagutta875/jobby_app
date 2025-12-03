import './index.css'

import {Component} from 'react'

class Header extends Component {
  render() {
    return (
      <div className="headerContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="websiteLogo"
        />
        <ul className="itemsList">
          <li className="listItem">Home</li>
          <li className="listItem">Jobs</li>
        </ul>
        <button type="button" className="logoutButton">
          Logout
        </button>
      </div>
    )
  }
}
export default Header
