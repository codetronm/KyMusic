import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Dowlond, Navbar, Section, Search, Premium, Support, Player } from './components/index'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="box">
    <Navbar />
      <Routes>
        <Route path='/' element={<Section />}/>
        <Route path='/player' element={<Player />}/>
        <Route path='/search/:value' element={<Search />}/>
        <Route path='/premium' element={<Premium />}/>
        <Route path='/dowlond' element={<Dowlond />}/>
        <Route path='/support' element={<Support />}/>
      </Routes>
      </div>
    </>
  )
}

export default App
