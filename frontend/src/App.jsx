import React from 'react'
import Register from './pages/Register.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './pages/Login.jsx'
import ProtectedRoutes,{Unauthorised} from './pages/ProtectedRoutes.jsx'
import SellerDashboard from './pages/SellerDashboard.jsx'

export default function App() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path = "/seller/dashboard" element={
          <ProtectedRoutes allowedRole="seller">
            <sellerDashboard/>
          </ProtectedRoutes>
        }/>
        <Route path = '/unauthorised' element={<Unauthorised/>}/>
    </Routes>
    </BrowserRouter>
  )
}
