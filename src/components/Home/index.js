import {Navigate, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'

const Home = () => {
  const token = Cookies.get('jwt_token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <>
      <Header />
      <h1>Welcome</h1>
      <Link to="/tasks">Go to Tasks</Link>
    </>
  )
}

export default Home