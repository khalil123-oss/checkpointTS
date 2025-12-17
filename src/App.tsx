
import './App.css'
import { Route, Routes } from 'react-router-dom'
import   Employee from './Pages/Employe'
import AddPage from './Pages/AddPage'
import EditPage from './Pages/EditPage'
import DeletePage from './Pages/DeletePage'
 


function App() {
 

  return (
    <div>
  <Routes>
    <Route path='/' element={<Employee/> } />
    <Route path='/add' element={<AddPage/>} />
    <Route path='/delete' element={<DeletePage/>} />
    <Route path='/edit/:id' element={<EditPage/>} />
  </Routes>
    </div>
  )
}

export default App
