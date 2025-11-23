import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './App.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class App extends Component {
  state = {
    guideList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getGuideDetails()
  }

  getGuideDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const apiUrl = 'https://apis.ccbp.in/tg/packages'

    try {
      const response = await fetch(apiUrl)
      if (response.ok) {
        const data = await response.json()
        const fetchedData = data.packages
        const updatedData = fetchedData.map(eachItem => ({
          description: eachItem.description,
          id: eachItem.id,
          imageUrl: eachItem.image_url,
          name: eachItem.name,
        }))
        console.log(updatedData)
        this.setState({
          guideList: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {guideList} = this.state

    return (
      <ul className="package-list">
        {guideList.map(each => (
          <li key={each.id} className="package-item">
            <img src={each.imageUrl} alt={each.name} className="package-img" />
            <h1 className="package-name">{each.name}</h1>
            <p>{each.description}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" color="#52bbf0" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="error-view">
      <h2>Something went wrong</h2>
      <button type="button" onClick={this.getGuideDetails}>
        Retry
      </button>
    </div>
  )

  renderSwitchViews = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="app-container">
        <h1 className="title">Travel Guide</h1>
        {this.renderSwitchViews()}
      </div>
    )
  }
}

export default App
