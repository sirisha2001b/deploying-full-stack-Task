import {Routes, Route} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Tasks from './components/Tasks'

const App = () => (
  <Routes>
    <Route path="/login" element={<LoginForm />} />
    <Route path="/" element={<Home />} />
    <Route path="/tasks" element={<Tasks />} />
  </Routes>
)

export default App