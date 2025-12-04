import './index.css'
import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

const JobCard = props => {
  const {details} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = details

  return (
    <li className="job-card-item">
      <Link to={`/jobs/${id}`} className="job-card-link">
        <div className="job-card-container">
          <div className="job-card-header">
            <img
              src={companyLogoUrl}
              alt="company logo"
              className="company-logo"
            />

            <div className="title-rating">
              <h1 className="job-title">{title}</h1>

              <div className="rating-container">
                <AiFillStar className="star-icon" />
                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>

          <div className="job-info-row">
            <div className="loc-emp">
              <div className="info-item">
                <MdLocationOn className="job-icon" />
                <p className="job-info-text">{location}</p>
              </div>

              <div className="info-item">
                <BsBriefcaseFill className="job-icon" />
                <p className="job-info-text">{employmentType}</p>
              </div>
            </div>

            <p className="package">{packagePerAnnum}</p>
          </div>

          <hr className="job-card-line" />

          <h1 className="description-heading">Description</h1>
          <p className="description-text">{jobDescription}</p>
        </div>
      </Link>
    </li>
  )
}

export default JobCard
