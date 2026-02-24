import React, { useContext, useState } from 'react'
import axios from '../services/axiosInstance.jsx'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const {login} = useContext(AuthContext)
  const [loginFormData, setLoginFormData] = useState({
    email: "", password: ""
  })
  const navigate = useNavigate()

  function handleChange(e) {
    setLoginFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  function handleLogin(e) {
    e.preventDefault()
    axios.post("/seller/login", loginFormData)
      .then((res) => {
        alert("login successfull")
        console.log(res)
        login(res.data)

        navigate("/")
      })
      .catch((err) => {
        console.log(err)

      })
  }
  return (
    <div>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder=' enter email'
          onChange={handleChange} />

        <br />
        <input
          type="password"
          name='password'
          placeholder='enter your password'
          onChange={handleChange} />
        <br />
        <button>Login</button>
      </form>
      {/* <Link to="/forget-password">Forget Password</Link> */}
    </div>
  )
}
