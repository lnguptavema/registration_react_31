import {Component} from 'react'

import './index.css'

class RegistrationForm extends Component {
  state = {
    submitClicked: false,
    firstName: '',
    lastName: '',
    errorMsg: '',
    errorMsgLast: '',
  }

  inputFirstNameChangeFunction = event => {
    this.setState({firstName: event.target.value})
  }

  inputLastNameChangeFunction = event => {
    this.setState({lastName: event.target.value})
  }

  formSubmitted = event => {
    event.preventDefault()
    const {submitClicked, lastName, firstName} = this.state

    if (lastName !== '' && firstName !== '') {
      this.setState({
        submitClicked: !submitClicked,
        errorMsg: '',
        errorMsgLast: '',
        firstName: '',
        lastName: '',
      })
    }
    if (lastName === '') {
      this.setState({errorMsgLast: 'Required'})
    }
    if (firstName === '') {
      this.setState({errorMsg: 'Required'})
    }
  }

  buttonClickedSubmitAnother = () => {
    const {submitClicked, lastName, firstName} = this.state
    this.setState({submitClicked: !submitClicked})
  }

  eventHandler = event => {
    const {lastName, submitClicked} = this.state
    if (event.target.value === '') {
      this.setState({errorMsg: 'Required'})
    } else {
      this.setState({errorMsg: ''})
    }
  }

  eventHandlerLast = event => {
    const {lastName, submitClicked} = this.state
    if (event.target.value === '') {
      this.setState({errorMsgLast: 'Required'})
    } else {
      this.setState({errorMsgLast: ''})
    }
  }

  renderForm() {
    const {errorMsg, errorMsgLast} = this.state
    return (
      <div className="mainContainer">
        <h1 className="registrationHeading">Registration</h1>
        <form onSubmit={this.formSubmitted}>
          <label htmlFor="inputName">FIRST NAME</label>
          <input
            onBlur={this.eventHandler}
            onChange={this.inputFirstNameChangeFunction}
            type="text"
            id="inputName"
            placeholder="First name"
          />
          <p className="errorMsg">{errorMsg} </p>
          <label htmlFor="inputNameLast">LAST NAME</label>
          <input
            onChange={this.inputLastNameChangeFunction}
            type="text"
            onBlur={this.eventHandlerLast}
            id="inputNameLast"
            placeholder="Last name"
          />{' '}
          <p className="errorMsg">{errorMsgLast} </p>
          <button className="submitButton" type="submit">
            Submit
          </button>
        </form>
      </div>
    )
  }

  renderSubmission() {
    return (
      <div className="mainContainer">
        <div className="card1">
          <img
            alt="success"
            src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
          />
          <p className="successubmission">Submitted Successfully</p>
          <button
            className="submitAgainButton"
            type="button"
            onClick={this.buttonClickedSubmitAnother}
          >
            Submit Another Response
          </button>
        </div>
      </div>
    )
  }

  render() {
    const {submitClicked} = this.state
    return (
      <div>{submitClicked ? this.renderSubmission() : this.renderForm()}</div>
    )
  }
}
export default RegistrationForm
