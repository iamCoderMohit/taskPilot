import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import Tasks from './pages/Tasks'
import NewTask from './pages/NewTask'
import Today from './pages/Today'
import Week from './pages/Week'
import Month from './pages/Month'
import Task from './pages/Task'
import Weeks from './pages/Weeks'
import Months from './pages/Months'

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/tasks' element={<Tasks />} />
        <Route path='/new' element={<NewTask />} />
        <Route path='/today' element={<Today />} />
        <Route path='/week' element={<Week />} />
        <Route path='/month' element={<Month />} />
        <Route path='/task/:id' element={<Task />} />
        <Route path='/week/:day' element={<Weeks />} />
        <Route path='/month/week/:day' element={<Months />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
