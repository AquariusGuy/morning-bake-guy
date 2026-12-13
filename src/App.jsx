import React from 'react'
import Navbar from './components/Navbar'
import MainLayout from './layouts/MainLayout'

import { Route, Routes } from 'react-router-dom'

import Product from './pages/Product'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Product />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />

    </Routes>


  )
}

export default App