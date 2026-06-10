import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Contact from './pages/Contact'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/category/:cid/' element={<Categories/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
