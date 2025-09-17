import React, { useEffect } from 'react'
import useAuth from '../hooks/useAuth'
import { useNavigate } from "react-router-dom";
const PublicRoute = ({children}) => {
    const {user,loading,isLoggedIn} = useAuth()
    console.log(user)
    const navigate = useNavigate()
   useEffect(() =>{
     if(!loading && isLoggedIn && user ) {
        navigate('/dashboard')
    }
 },[user,loading,navigate])
 if(loading){
    return <p>Loading ..</p>
 }
  return children
}

export default PublicRoute