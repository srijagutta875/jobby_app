import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import JobCard from '../JobCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    jobProfileDetails: {},
    profileApiStatus: apiStatusConstants.initial,
    searchInput: '',
    jobDetails: [],
    jobsApiStatus: apiStatusConstants.initial,
    employmentTypes: [],
    salaryRange: '',
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobDetails()
  }

  getProfileDetails = async () => {
    this.setState({
      profileApiStatus: apiStatusConstants.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }
      this.setState({
        jobProfileDetails: updatedData,
        profileApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        profileApiStatus: apiStatusConstants.failure,
      })
    }
  }

  getJobDetails = async () => {
    const {searchInput, salaryRange, employmentTypes} = this.state
    const employmentQuery = employmentTypes.join(',')
    const salaryQuery = salaryRange
    this.setState({
      jobsApiStatus: apiStatusConstants.inProgress,
    })
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentQuery}&minimum_package=${salaryQuery}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobsData = data.jobs.map(job => ({
        id: job.id,
        title: job.title,
        rating: job.rating,
        location: job.location,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        jobDescription: job.job_description,
        packagePerAnnum: job.package_per_annum,
      }))
      this.setState({
        jobDetails: updatedJobsData,
        jobsApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({jobsApiStatus: apiStatusConstants.failure})
    }
  }

  renderProfileSuccess = () => {
    const {jobProfileDetails} = this.state
    return (
      <div className="profileContainer">
        <img
          src={jobProfileDetails.profileImageUrl}
          alt="profile"
          className="profileImage"
        />
        <h1 className="profileName">{jobProfileDetails.name} </h1>
        <p className="profileBio">{jobProfileDetails.shortBio} </p>
      </div>
    )
  }

  searchChanged = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onClickSearch = () => {
    this.getJobDetails()
  }

  renderProfileSection = () => {
    const {profileApiStatus} = this.state

    switch (profileApiStatus) {
      case apiStatusConstants.success:
        return this.renderProfileSuccess()
      case apiStatusConstants.failure:
        return this.renderProfileFailure()
      case apiStatusConstants.inProgress:
        return this.renderProfileLoader()
      default:
        return null
    }
  }

  retryJobs = () => {
    this.getJobDetails()
  }

  retryProfile = () => {
    this.getProfileDetails()
  }

  renderJobsFailure = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem the page you are looking for.</p>
      <button type="button" onClick={this.retryJobs} className="retryButton">
        Retry
      </button>
    </div>
  )

  renderProfileFailure = () => (
    <div className="profileFailure">
      <button type="button" onClick={this.retryProfile} className="retryButton">
        Retry
      </button>
    </div>
  )

  renderJobsLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderProfileLoader = () => (
    <div className="loader-container profileFailure" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobsList = () => {
    const {jobDetails} = this.state
    return (
      <ul>
        {jobDetails.map(each => (
          <li key={each.id}>
            <JobCard details={each} />
          </li>
        ))}
      </ul>
    )
  }

  renderNoJobsView = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-image"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderJobsSection = () => {
    const {jobsApiStatus, jobDetails} = this.state
    switch (jobsApiStatus) {
      case apiStatusConstants.success:
        if (jobDetails.length === 0) {
          return this.renderNoJobsView()
        }
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderJobsFailure()
      case apiStatusConstants.inProgress:
        return this.renderJobsLoader()
      default:
        return null
    }
  }

  onChangeEmployement = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      if (checked) {
        return {employmentTypes: [...prevState.employmentTypes, value]}
      }
      return {
        employmentTypes: prevState.employmentTypes.filter(
          each => each !== value,
        ),
      }
    }, this.getJobDetails)
  }

  onChangeSalary = event => {
    this.setState(
      {
        salaryRange: event.target.value,
      },
      this.getJobDetails,
    )
  }

  render() {
    const {searchInput} = this.state
    return (
      <div>
        <Header />
        <div className="jobContainer">
          <div className="jobFirstContainer">
            {this.renderProfileSection()}
            <hr className="horizontalLine" />
            <div>
              <p>Type of Employement</p>
              <ul>
                {employmentTypesList.map(each => (
                  <li key={each.employmentTypeId}>
                    <input
                      type="checkbox"
                      id={each.employmentTypeId}
                      value={each.employmentTypeId}
                      onChange={this.onChangeEmployement}
                    />
                    <label htmlFor={each.employmentTypeId}>{each.label}</label>
                  </li>
                ))}
              </ul>
            </div>
            <hr className="horizontalLine" />
            <div>
              <p>Salary Range</p>
              <ul>
                {salaryRangesList.map(each => (
                  <li key={each.salaryRangeId}>
                    <input
                      type="radio"
                      name="salary"
                      id={each.salaryRangeId}
                      value={each.salaryRangeId}
                      onChange={this.onChangeSalary}
                    />
                    <label htmlFor={each.salaryRangeId}>{each.label}</label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="jobSecondContainer">
            <div className="searchContainer">
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.searchChanged}
                className="searchInput"
              />
              <button
                type="button"
                data-testid="searchButton"
                onClick={this.onClickSearch}
                className="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobsSection()}
          </div>
        </div>
      </div>
    )
  }
}
export default Jobs
