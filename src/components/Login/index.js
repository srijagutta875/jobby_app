import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'

import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {username: '', password: '', showerrorMsg: false, errorMsg: ''}

  submitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  submitFailure = errorMsg => {
    this.setState({
      showerrorMsg: true,
      errorMsg,
    })
  }

  submitingForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      this.submitSuccess(data.jwt_token)
    } else {
      this.submitFailure(data.error_msg)
    }
  }

  usernameChange = event => {
    this.setState({
      username: event.target.value,
    })
  }

  passwordChange = event => {
    this.setState({
      password: event.target.value,
    })
  }

  render() {
    const {username, password, showerrorMsg, errorMsg} = this.state
    console.log(username)
    console.log(password)
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="loginContainer">
        <div className="loginCard">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="loginWebsiteLogo"
          />
          <form onSubmit={this.submitingForm}>
            <div className="loginFormGroup">
              <label className="loginLabel" htmlFor="username">
                USERNAME
              </label>
              <input
                type="text"
                id="username"
                placeholder="Username"
                className="loginInput"
                value={username}
                onChange={this.usernameChange}
              />
            </div>

            <div className="loginFormGroup">
              <label className="loginLabel" htmlFor="password">
                PASSWORD
              </label>
              <input
                type="password"
                id="password"
                placeholder="Password"
                className="loginInput"
                value={password}
                onChange={this.passwordChange}
              />
            </div>
            <button type="submit" className="loginPageButton">
              Login
            </button>
            {showerrorMsg && <p className="errorPara">{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}
export default Login
