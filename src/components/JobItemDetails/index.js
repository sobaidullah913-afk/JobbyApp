import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {BiLinkExternal} from 'react-icons/bi'
import {withRouter} from 'react-router-dom'

import Header from '../Header'

import SimilarJobItem from '../SimilarJobItem'
import SkillsCard from '../SkillsCard'
import './index.css'

const apiStatusConstants = {
  initial: 'INITAIL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobData: {},
    similarJobsData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobData()
  }

  getFormattedSimilarData = data => ({
    companyLogoUrl: data.company_logo_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    location: data.location,
    rating: data.rating,
    title: data.title,
  })

  getFormattedData = data => ({
    companyLogoUrl: data.company_logo_url,
    companyWebsiteUrl: data.company_website_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    lifeAtCompany: {
      description: data.life_at_company.description,
      imageUrl: data.life_at_company.image_url,
    },
    location: data.location,
    rating: data.rating,
    title: data.title,
    packagePerAnnum: data.package_per_annum,
    skills: data.skills.map(eachSkill => ({
      imageUrl: eachSkill.image_url,
      name: eachSkill.name,
    })),
  })

  getJobData = async () => {
    const {match} = this.props
    const {id} = match.params
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const Url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(Url, options)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      const updatedData = this.getFormattedData(data.job_details)
      const updatedSimilarJobsData = data.similar_jobs.map(eachSimilarJob =>
        this.getFormattedSimilarData(eachSimilarJob),
      )
      console.log(updatedData)
      console.log(updatedSimilarJobsData)
      this.setState({
        jobData: updatedData,
        similarJobsData: updatedSimilarJobsData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderFailureView = () => (
    <div className="job-item">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="job-failure"
      />

      <h1 className="job-text">Oops! Something Went Wrong</h1>
      <p className="job-para">
        we Cannot seem to find the page you are looking for
      </p>

      <button
        className="job-button"
        type="button"
        id="button"
        onClick={this.getJobData}
      >
        retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="job-loader-contain" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetailsView = () => {
    const {jobData, similarJobsData} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
    } = jobData
    const {description, imageUrl} = lifeAtCompany

    return (
      <div className="job-details">
        <div className="job-item">
          <div className="logo-title">
            <div className="logo-title-contain">
              <img
                className="company-logo"
                src={companyLogoUrl}
                alt="job details company logo"
              />

              <div className="title-rating">
                <h1 className="title-head">{title}</h1>
                <div className="rating-contain">
                  <BsStarFill className="rating-icon" />
                  <p className="rating-text">{rating}</p>
                </div>
              </div>
            </div>

            <div className="location-package">
              <div className="location-employe">
                <div className="location-contain">
                  <MdLocationOn className="location-icon" />
                  <p className="location-head">{location}</p>
                </div>

                <div className="employe-type">
                  <BsFillBriefcaseFill className="brief-icon" />
                  <p className="type-head">{employmentType}</p>
                </div>
              </div>

              <p className="package">{packagePerAnnum}</p>
            </div>
          </div>
          <hr className="line" />
          <div className="description-visit">
            <h1 className="description-head">Description</h1>
            <div className="visit-contain">
              <a className="visit-head" href={companyWebsiteUrl}>
                Visit
                <BiLinkExternal className="visit-icon" />
              </a>
            </div>
          </div>

          <p className="description-text">{jobDescription}</p>
          <h1 className="skills-head">Skills</h1>
          <ul className="skills-list">
            {skills.map(eachSkill => (
              <SkillsCard skillDetails={eachSkill} key={eachSkill.name} />
            ))}
          </ul>
          <h1 className="life-head"> Life at Company</h1>
          <div className="company-at-life">
            <p className="life-at-para">{description}</p>

            <img
              className="life-at-image"
              src={imageUrl}
              alt="life at company"
            />
          </div>
        </div>
        <h1 className="similar-head">Similar Jobs</h1>
        <ul className="similar-jobs-list">
          {similarJobsData.map(eachSimilarJob => (
            <SimilarJobItem
              key={eachSimilarJob.id}
              jobDetails={eachSimilarJob}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderJobDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetailsView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-details">{this.renderJobDetails()}</div>
      </>
    )
  }
}

export default withRouter(JobItemDetails)
