
import './App.css'
import { Route, Routes } from 'react-router-dom'
import   Employee from './Pages/Employe'
import EditPage from './Pages/EditPage'
 


function App() {
 

  return (
    <div>
  <Routes>
    <Route path='/' element={<Employee/> } />
    <Route path='/edit/:id' element={<EditPage/>} />
  </Routes>
    </div>
  )
}

export default App
