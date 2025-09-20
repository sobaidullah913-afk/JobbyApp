import {Link} from 'react-router-dom'
import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const JobCard = props => {
  const {jobData} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
    id,
  } = jobData

  return (
    <Link to={`/jobs/${id}`} className="link-item">
      <li className="job-item">
        <div className="logo-title">
          <div className="logo-title-contain">
            <img
              className="company-logo"
              src={companyLogoUrl}
              alt="company logo"
            />

            <div className="title-rating">
              <h1 className="title-head">{title}</h1>
              <div className="rating-contain">
                <BsStarFill className="rating-icon" />
                <p className="rating-head">{rating}</p>
              </div>
            </div>
          </div>

          <div className="location-pack">
            <div className="location-employe">
              <div className="locate-contain">
                <MdLocationOn className="location-icon" />
                <p className="location-head">{location}</p>
              </div>

              <div className="employe-type">
                <BsFillBriefcaseFill className="brief-icon" />
                <p className="employe-head">{employmentType}</p>
              </div>
            </div>
            <p className="package-head">{packagePerAnnum}</p>
          </div>
        </div>

        <hr className="line" />
        <h1 className="head">Description</h1>
        <p className="text">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
