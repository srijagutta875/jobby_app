import './index.css'

import {Component} from 'react'

import Header from '../Header'

class Jobs extends Component {
  render() {
    return (
      <div>
        <Header />
        <div className="jobContainer">
          <h1>Jobs</h1>
        </div>
      </div>
    )
  }
}
export default Jobs
