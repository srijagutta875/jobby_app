import './index.css'

import {Component} from 'react'

import {Link} from 'react-router-dom'

import Header from '../Header'

class Home extends Component {
  render() {
    return (
      <div className="homeContainer">
        <Header />
        <div className="homeInsideContainer">
          <div className="home">
            <h1 className="homeHeading">Find The Job That Fits Your Life</h1>
            <p className="homePara">
              Millions of people are searching for jobs,salary
              information,company reviews.Find the job that fits your abilities
              and potential.
            </p>
            <button className="homeButton" type="button">
              <Link to="/jobs" className="joblinkItem">
                Find Jobs
              </Link>
            </button>
          </div>
        </div>
      </div>
    )
  }
}
export default Home
