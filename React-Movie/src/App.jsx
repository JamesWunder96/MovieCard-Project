import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from "./pages/Home"
import {Routes, Route} from "react-router-dom"
import './css/App.css'
import Favorites from './pages/favorites'
import NavBar from './components/NavBar'

function App() {
  return (
    <div>
      <NavBar></NavBar>
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favorites" element={<Favorites/>}/>
      </Routes>
    </main>
    </div>
  );
  
}



export default App
