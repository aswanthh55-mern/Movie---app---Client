import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom'
import './Style/Global.css'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Home'
import Header from './Components/User/Header'
import UserProtectedRoute from './Components/ProtectedRoute/UserProtectedRoute'
import Dashboard from './Pages/Dashboard'
import AddMovie from './Pages/AddMovie'
import MoviePage from './Pages/MoviePage'


function App() {



  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet"></link>
      <Routes>
        <Route>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Route>
        <Route element={<UserProtectedRoute />}>
           <Route path='/home' element={<Home />} />
           <Route path='/dashboard' element={<Dashboard />} />
           <Route path='/addmovie' element={<AddMovie />} />
           <Route path="/moviepage/:id" element={<MoviePage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
