import React,{useContext} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import axios from '../services/axiosInstance.jsx'

export default function Navigation() {
    const {user,logout} = useContext(AuthContext)
    const navigate=useNavigate()
    async function handleLogout(){
        await axios.post("/seller/logout")
        .then(()=>{
            logout()
            navigate("/logout")
        })
        .catch(err=>{
            console.log(err)
        })
    }
  return (
    <div>
      {
        !user &&(
            <>
             <Link to='/login'>Login</Link>
             <Link to = "/register">Register</Link>
            </>
        )
      }
      {
        user.role == "seller" && (
            <>
                <Link to = "/seller/dashboard">Dashboard</Link>
                <Link to = "/add-product">Add product</Link>
            </>
        )
      }
      {
        user.role == "buyer" && (
            <>
                <Link to = "/buyer/dashboard">Dashboard</Link>
                <Link to = "/cart">Cart</Link>
                <Link to = "/order">Order</Link>
            </>
        )
      }
      {
        user &&(
            <Link onClick={handleLogout}>Logout</Link>
        )
      }
    </div>
  )
}
