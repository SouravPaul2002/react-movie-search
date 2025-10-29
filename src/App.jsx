import { Route, Routes } from 'react-router-dom'
import './css/App.css';
import Favourite from './pages/Favourite'
import Home from './pages/Home'
import Contact from './pages/Contact'
import NavBar from './components/NavBar'

function App() {
  return (
    <>
      <NavBar />
      <main className="main-container">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favourite' element={<Favourite />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </main>
    </>
  )
}

export default App
