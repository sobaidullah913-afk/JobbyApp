import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const SimilarJobItem = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = jobDetails

  return (
    <li className="similar-job">
      <div className="logo-title">
        <div className="title-contain">
          <img
            src={companyLogoUrl}
            className="company-logo"
            alt="similar job company logo"
          />
          <div className="title-rating">
            <h1 className="title-head">{title}</h1>
            <div className="rating-contain">
              <BsStarFill className="rating-icon" />
              <p className="rating-head">{rating}</p>
            </div>
          </div>
        </div>

        <h1 className="ds-head">Description</h1>
        <p className="ds-text">{jobDescription}</p>
        <div className="location-employe">
          <div className="location-contain">
            <MdLocationOn className="location-icon" />
            <p className="location-head">{location}</p>
          </div>

          <div className="employe-type">
            <BsFillBriefcaseFill className="brief-icon" />
            <p className="employe-head">{employmentType}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
