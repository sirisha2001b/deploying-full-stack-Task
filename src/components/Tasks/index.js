import {Component} from 'react'
import Cookies from 'js-cookie'
import {Navigate} from 'react-router-dom'
import Header from '../Header'

class Tasks extends Component {
  state = {
    tasks: [],
    title: '',
  }

  componentDidMount() {
    this.getTasks()
  }

  getTasks = async () => {
    const token = Cookies.get('jwt_token')

    const res = await fetch('https://deploying-task-backend-2.onrender.com/tasks/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const data = await res.json()
    this.setState({tasks: data})
  }

  addTask = async () => {
    const {title} = this.state
    const token = Cookies.get('jwt_token')

    await fetch('https://deploying-task-backend-2.onrender.com/tasks/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({title}),
    })

    this.setState({title: ''})
    this.getTasks()
  }

  deleteTask = async id => {
    const token = Cookies.get('jwt_token')

    await fetch(`https://deploying-task-backend-2.onrender.com/tasks/${id}/`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    this.getTasks()
  }

  render() {
    const {tasks, title} = this.state
    const token = Cookies.get('jwt_token')

    if (!token) {
      return <Navigate to="/login" replace />
    }

    return (
      <>
        <Header />
        <h2>Tasks</h2>

        <input
          value={title}
          onChange={e => this.setState({title: e.target.value})}
          placeholder="New Task"
        />
        <button onClick={this.addTask}>Add</button>

        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              {task.title}
              <button onClick={() => this.deleteTask(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </>
    )
  }
}

export default Tasks