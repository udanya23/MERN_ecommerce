import React,{useContext} from 'react'
import {Authcontext} from '../context/AuthContext.jsx'
import {Navigate} from 'react-router-dom'
export default function ProtectedRoutes({children,allowedRole}){

    const {user} = useContext(Authcontext)
    if(!user){
        <Navigate to ="/login" replace/>
    }
    if(allowedRole && !user.role === allowedRole)
        <Navigate to = "/unauthorised" replace/>

  return (
    <div>
      {children}
    </div>
  )
}

export const Unauthorised = () => {
    return (
        <div>
            <h2>You are not authorised</h2>
        </div>
    )
}