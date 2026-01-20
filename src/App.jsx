import React from 'react'
import Navbar from './components/navbar/Navbar'
import Sidebar from './components/sidebar/Sidebar'
import {Routes, Route} from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { Toaster } from 'react-hot-toast'

const App = () => {

  const url = "https://food-delivery-backend-1-kipy.onrender.com";

  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path='/' element={<Add  url={url}/>} />
          <Route path='/add' element={<Add  url={url}/>} />
          <Route path='/list' element={<List  url={url}/>} />
          <Route path='/orders' element={<Orders  url={url}/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
