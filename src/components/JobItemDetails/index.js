import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import Header from '../Header'

const apistatus = {
  initial: 'INITIAL',
  progress: 'PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}
class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobs: [],
    jobdetailsApiStatus: apistatus.initial,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({
      jobdetailsApiStatus: apistatus.progress,
    })
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = {
        id: data.job_details.id,
        title: data.job_details.title,
        rating: data.job_details.rating,
        location: data.job_details.location,
        companyLogoUrl: data.job_details.company_logo_url,
        employmentType: data.job_details.employment_type,
        packagePerAnnum: data.job_details.package_per_annum,
        jobDescription: data.job_details.job_description,
        companyWebsiteUrl: data.job_details.company_website_url,
        skills: data.job_details.skills.map(skill => ({
          name: skill.name,
          imageUrl: skill.image_url,
        })),
        lifeAtCompany: {
          description: data.job_details.life_at_company.description,
          imageUrl: data.job_details.life_at_company.image_url,
        },
      }
      const updatedSimilarJobs = data.similar_jobs.map(job => ({
        id: job.id,
        title: job.title,
        rating: job.rating,
        location: job.location,
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        jobDescription: job.job_description,
      }))
      this.setState({
        jobDetails: updatedData,
        similarJobs: updatedSimilarJobs,
        jobdetailsApiStatus: apistatus.success,
      })
    } else {
      this.setState({
        jobdetailsApiStatus: apistatus.failure,
      })
    }
  }

  renderJobDetailsLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  retryJobDetails = () => {
    this.getJobDetails()
  }

  renderJobDetailsFailure = () => (
    <div>
      <Header />
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button
        type="button"
        onClick={this.retryJobDetails}
        className="retryButton"
      >
        Retry
      </button>
    </div>
  )

  renderJobDetailsSuccess = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      title,
      companyLogoUrl,
      rating,
      employmentType,
      location,
      packagePerAnnum,
      jobDescription,
      companyWebsiteUrl,
      skills,
      lifeAtCompany,
    } = jobDetails

    return (
      <>
        <Header />
        <div className="job-item-details-container">
          <div className="job-details-card">
            {/* Top Header */}
            <div className="top-section">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-logo"
              />

              <div className="title-rating-container">
                <h1 className="job-title">{title}</h1>

                <div className="rating-container">
                  <AiFillStar className="star-icon" />
                  <p className="rating">{rating}</p>
                </div>
              </div>
            </div>

            {/* Meta Data Row */}
            <div className="job-meta-data">
              <div className="location-employment">
                <div className="meta-item">
                  <MdLocationOn className="meta-icon" />
                  <p>{location}</p>
                </div>

                <div className="meta-item">
                  <BsBriefcaseFill className="meta-icon" />
                  <p>{employmentType}</p>
                </div>
              </div>

              <p className="package">{packagePerAnnum}</p>
            </div>

            <hr className="horizontal-line" />

            {/* Description with Visit Link */}
            <div className="visit-row">
              <h1 className="description-heading">Description</h1>
              <a
                href={companyWebsiteUrl}
                className="visit-link"
                target="_blank"
                rel="noreferrer"
              >
                Visit ↗
              </a>
            </div>

            <p className="description-text">{jobDescription}</p>

            {/* Skills */}
            <div className="skills-section">
              <h1 className="skills-heading">Skills</h1>

              <ul className="skills-list">
                {skills.map(each => (
                  <li key={each.name} className="skill-item">
                    <img
                      src={each.imageUrl}
                      alt={each.name}
                      className="skill-image"
                    />
                    <p>{each.name}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Life at Company */}
            <div className="life-container">
              <h1 className="life-heading">Life at Company</h1>

              <div className="life-content">
                <p className="life-description">{lifeAtCompany.description}</p>

                <img
                  src={lifeAtCompany.imageUrl}
                  alt="life at company"
                  className="life-image"
                />
              </div>
            </div>
          </div>

          {/* Similar Jobs */}
          <div className="similar-jobs-container">
            <h1 className="similar-heading">Similar Jobs</h1>

            <ul className="similar-list">
              {similarJobs.map(job => (
                <li key={job.id} className="similar-job-card">
                  <img
                    src={job.companyLogoUrl}
                    alt="similar job company logo"
                    className="similar-logo"
                  />

                  <h1 className="similar-title">{job.title}</h1>

                  <div className="rating-container">
                    <AiFillStar className="star-icon" />
                    <p>{job.rating}</p>
                  </div>

                  <h1 className="description-heading">Description</h1>
                  <p className="similar-desc">{job.jobDescription}</p>

                  <div
                    className="location-employment"
                    style={{marginTop: '10px'}}
                  >
                    <div className="meta-item">
                      <MdLocationOn className="meta-icon" />
                      <p>{job.location}</p>
                    </div>

                    <div className="meta-item">
                      <BsBriefcaseFill className="meta-icon" />
                      <p>{job.employmentType}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }

  render() {
    const {jobdetailsApiStatus} = this.state

    switch (jobdetailsApiStatus) {
      case apistatus.success:
        return this.renderJobDetailsSuccess()
      case apistatus.failure:
        return this.renderJobDetailsFailure()
      case apistatus.progress:
        return this.renderJobDetailsLoader()
      default:
        return null
    }
  }
}
export default JobItemDetails
