import {Component} from 'react'
import Cookies from 'js-cookie'
import {Navigate} from 'react-router-dom'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    error: '',
    loginSuccess: false,
  }

  submitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state

    const res = await fetch('https://deploying-task-backend-2.onrender.com/login/', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({username, password}),
    })

    const data = await res.json()

    if (res.ok) {
      Cookies.set('jwt_token', data.jwtToken)
      this.setState({loginSuccess: true})
    } else {
      this.setState({error: data})
    }
  }

  render() {
    const {loginSuccess} = this.state

    if (loginSuccess || Cookies.get('jwt_token')) {
      return <Navigate to="/" replace />
    }

    return (
      <form onSubmit={this.submitForm}>
        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={e => this.setState({username: e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => this.setState({password: e.target.value})}
        />

        <button type="submit">Login</button>

        <p>{this.state.error}</p>
      </form>
    )
  }
}

export default LoginForm